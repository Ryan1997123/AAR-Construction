type EmailAttachment = {
  disposition: "attachment";
  filename: string;
  type: string;
  content: ArrayBuffer;
};

// Provided by the Workers runtime.
declare class FixedLengthStream extends TransformStream<Uint8Array, Uint8Array> {
  constructor(length: number);
}

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  EMAIL: {
    send: (message: {
      to: string;
      from: { email: string; name: string };
      replyTo: string;
      subject: string;
      text: string;
      attachments?: EmailAttachment[];
    }) => Promise<unknown>;
  };
  INQUIRY_TO: string;
  INQUIRY_FROM: string;
  TURNSTILE_SECRET_KEY?: string;
}

const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024;
const MAX_ATTACHMENTS = 30;
const MAX_REQUEST_BYTES = MAX_ATTACHMENT_BYTES + 1024 * 1024;
const ALLOWED_FILES = /\.(pdf|dwg|jpe?g|png)$/i;
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status });

const readText = (form: FormData, name: string, max: number) => {
  const value = form.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

const oneLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

async function passedTurnstile(token: string, secret: string, ip: string | null) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return reply(405, "method_not_allowed");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_REQUEST_BYTES) {
    return reply(413, "too_large");
  }
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error("TURNSTILE_SECRET_KEY is not set");
    return reply(500, "not_configured");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, "bad_request");
  }

  // Real visitors never see this field. Bots fill it in.
  if (readText(form, "company_website", 200)) return reply(200);

  const token = readText(form, "cf-turnstile-response", 4096);
  if (!token) return reply(403, "security_check");
  if (!(await passedTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get("cf-connecting-ip")))) {
    return reply(403, "security_check");
  }

  const name = oneLine(readText(form, "name", 200));
  const company = oneLine(readText(form, "company", 200));
  const email = oneLine(readText(form, "email", 254));
  const phone = oneLine(readText(form, "phone", 60));
  const address = oneLine(readText(form, "project_address", 300));
  const projectType = readText(form, "project_type", 20);
  const timeline = oneLine(readText(form, "timeline", 300));
  const message = readText(form, "message", 10000);

  if (!name || !EMAIL_PATTERN.test(email)) return reply(400, "missing_fields");

  const files = form
    .getAll("drawings")
    .filter((entry): entry is File => typeof entry !== "string" && entry.size > 0);
  if (files.some((file) => !ALLOWED_FILES.test(file.name))) return reply(400, "file_type");
  if (files.reduce((total, file) => total + file.size, 0) > MAX_ATTACHMENT_BYTES) {
    return reply(413, "too_large");
  }
  if (files.length > MAX_ATTACHMENTS) return reply(400, "too_many_files");

  const typeLabel =
    projectType === "commercial" ? "Commercial" : projectType === "residential" ? "Residential" : "Not given";

  const text = [
    "New inquiry from the AAR website",
    "",
    `Name: ${name}`,
    `Company / firm: ${company || "Not given"}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not given"}`,
    `Project address: ${address || "Not given"}`,
    `Project type: ${typeLabel}`,
    `Timeline: ${timeline || "Not given"}`,
    `Files attached: ${files.length}`,
    "",
    "Message:",
    message || "Not given",
    "",
    "Reply to this email to answer them directly.",
  ].join("\n");

  const attachments = await Promise.all(
    files.map(async (file): Promise<EmailAttachment> => ({
      disposition: "attachment",
      filename: oneLine(file.name),
      type: file.type || "application/octet-stream",
      content: await file.arrayBuffer(),
    })),
  );

  try {
    await env.EMAIL.send({
      to: env.INQUIRY_TO,
      from: { email: env.INQUIRY_FROM, name: "AAR Website" },
      replyTo: email,
      subject: `Website inquiry (${typeLabel}): ${name}`.slice(0, 200),
      text,
      ...(attachments.length > 0 ? { attachments } : {}),
    });
  } catch (error) {
    console.error("Inquiry email failed", error);
    return reply(502, "email_failed");
  }

  return reply(200);
}

/** Workers static assets ignore Range requests, and without them browsers can't skip through a video. */
async function serveVideo(request: Request, env: Env): Promise<Response> {
  const load = (method: string) =>
    env.ASSETS.fetch(new Request(request.url, { method, headers: withoutRange(request.headers) }));
  const asset = await load(request.method);
  const isVideo = asset.headers.get("content-type")?.startsWith("video/");
  if (asset.status !== 200 || !isVideo) return asset;

  const size = Number(asset.headers.get("content-length")) || (await measure(`${request.url} ${asset.headers.get("etag")}`, load));
  if (!size) return asset;

  const headers = new Headers(asset.headers);
  headers.set("accept-ranges", "bytes");
  headers.set("content-length", String(size));
  const range = request.headers.get("range");
  const ifRange = request.headers.get("if-range");
  const match = range?.match(/^bytes=(\d*)-(\d*)$/);
  const usable = request.method === "GET" && asset.body && match && (match[1] || match[2]) && (!ifRange || ifRange === headers.get("etag"));
  if (!usable || !match || !asset.body) return new Response(asset.body, { status: 200, headers });

  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end) {
    await asset.body.cancel();
    headers.set("content-range", `bytes */${size}`);
    headers.delete("content-length");
    return new Response(null, { status: 416, headers });
  }

  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end - start + 1));
  if (start === 0 && end === size - 1) return new Response(asset.body, { status: 206, headers });

  const { readable, writable } = new FixedLengthStream(end - start + 1);
  void copyRange(asset.body, writable, start, end).catch(() => undefined);
  return new Response(readable, { status: 206, headers });
}

const videoSizes = new Map<string, number>();

/** The asset response doesn't always say how long the file is, so count it once and remember it. */
async function measure(key: string, load: (method: string) => Promise<Response>) {
  const known = videoSizes.get(key);
  if (known) return known;
  const { body } = await load("GET");
  if (!body) return 0;
  const reader = body.getReader();
  let size = 0;
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) size += chunk.value.byteLength;
  videoSizes.set(key, size);
  return size;
}

function withoutRange(source: Headers) {
  const headers = new Headers(source);
  headers.delete("range");
  headers.delete("if-range");
  return headers;
}

async function copyRange(source: ReadableStream<Uint8Array>, target: WritableStream<Uint8Array>, start: number, end: number) {
  const reader = source.getReader();
  const writer = target.getWriter();
  let position = 0;
  try {
    while (position <= end) {
      const { done, value } = await reader.read();
      if (done) break;
      const from = Math.max(0, start - position);
      const to = Math.min(value.byteLength, end + 1 - position);
      if (from < to) await writer.write(value.subarray(from, to));
      position += value.byteLength;
    }
    await writer.close();
  } catch (error) {
    await writer.abort(error).catch(() => undefined);
  } finally {
    await reader.cancel().catch(() => undefined);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request, env);
    if (pathname.startsWith("/api/")) return reply(404, "not_found");
    if (pathname.startsWith("/videos/")) return serveVideo(request, env);
    return env.ASSETS.fetch(request);
  },
};
