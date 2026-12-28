type EmailAttachment = {
  disposition: "attachment";
  filename: string;
  type: string;
  content: ArrayBuffer;
};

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request, env);
    if (pathname.startsWith("/api/")) return reply(404, "not_found");
    return env.ASSETS.fetch(request);
  },
};
