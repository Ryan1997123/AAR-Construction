import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/Button";
import chevronDown from "@/assets/icons/chevron-down.svg";
import contactPhoto from "@/assets/images/contact-bathroom.jpg";
import contactPhotoWebp from "@/assets/images/contact-bathroom.webp";
import { SITE } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";
import { EASE, useReducedMotionPreference } from "@/lib/motion";

const CONTACT = {
  businessName: "AAR Construction Corp.",
  hoursSpecification: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
  areaServed: ["New York City", "Westchester", "Yonkers", "Hudson Valley"],
};

const faqs = [
  {
    question: "Are estimates free?",
    answer: "Yes. Homeowner estimates are free. Send the inquiry form or call, and Armando will set up a walkthrough.",
  },
  {
    question: "Do you need drawings to get an estimate?",
    answer: [
      "For sizeable projects, yes: anything beyond a cosmetic interior or exterior renovation.",
      "This will save us time and will minimize confusion in the planning phase.",
    ],
  },
  {
    question: "Do you work in co-ops and condos?",
    answer: "Yes. Board approvals, alteration agreements and building rules are part of the plan from day one.",
  },
  {
    question: "Do you work with my architect or designer?",
    answer: "Yes. All of our large scale work is built using the guidance of registered architects and professional designers, no matter the firm.",
  },
  {
    question: "Where do you work?",
    answer: "New York City, Westchester, Yonkers, and the greater Hudson Valley.",
  },
  {
    question: "How soon can you start?",
    answer: [
      "Once drawings are prepared and estimates are agreed upon, DOB filing starts right away while we await permits.",
      "We start working immediately to align our schedule with yours.",
    ],
  },
];

const MAX_DRAWING_BYTES = 15 * 1024 * 1024;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

type ProjectType = "" | "residential" | "commercial";
type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectAddress: string;
  projectType: ProjectType;
  timeline: string;
  message: string;
};
type FieldName = keyof FormValues | "drawings";
type FieldErrors = Partial<Record<FieldName, string>>;
type TurnstileOptions = {
  sitekey: string;
  size: "flexible";
  appearance: "interaction-only";
  execution: "execute";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
  "timeout-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      execute: (widgetId: string) => void;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const initialValues: FormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectAddress: "",
  projectType: "",
  timeline: "",
  message: "",
};

const fieldLabels: Record<FieldName, string> = {
  name: "Name",
  company: "Company / firm",
  email: "Email",
  phone: "Phone",
  projectAddress: "Project address",
  projectType: "Project type",
  timeline: "Timeline",
  drawings: "Drawings / Photos",
  message: "Message",
};

const validationOrder: FieldName[] = [
  "name",
  "company",
  "email",
  "phone",
  "projectAddress",
  "projectType",
  "timeline",
  "drawings",
  "message",
];

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function SectionLabel({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`section-label eyebrow${dark ? " section-label-dark" : ""}`}>
      <span className="eyebrow-mark" />
      {children}
    </p>
  );
}

function FieldLabel({
  htmlFor,
  children,
  required = false,
  optional = false,
}: {
  htmlFor: string;
  children: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <label className="field-label" htmlFor={htmlFor}>
      {children}
      {required && <span className="req" aria-hidden="true">*</span>}
      {optional && <span className="opt">(Optional)</span>}
    </label>
  );
}

function ErrorMessage({ id, message }: { id: string; message?: string }) {
  return message ? <p className="field-error" id={id}>{message}</p> : null;
}

function InquiryForm() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [turnstileError, setTurnstileError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const inquiryRef = useRef<HTMLElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetRef = useRef<string | null>(null);
  const pendingSubmitRef = useRef(false);
  const submittedRef = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const fieldRefs = useRef<Record<FieldName, HTMLElement | null>>({
    name: null,
    company: null,
    email: null,
    phone: null,
    projectAddress: null,
    projectType: null,
    timeline: null,
    drawings: null,
    message: null,
  });
  const sendInquiryRef = useRef<(token: string | null) => Promise<void>>(async () => {});

  const updateValue = <Key extends keyof FormValues>(key: Key, value: FormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const validateField = (field: FieldName, currentValues: FormValues, currentFiles: File[]) => {
    switch (field) {
      case "name":
        return currentValues.name.trim() ? "" : "Enter your name.";
      case "email":
        if (!currentValues.email.trim()) return "Enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentValues.email.trim())
          ? ""
          : "Enter a valid email address.";
      case "phone":
        if (!currentValues.phone.trim()) return "Enter your phone number.";
        return currentValues.phone.replace(/\D/g, "").length >= 10
          ? ""
          : "Enter a phone number with at least 10 digits.";
      case "projectAddress":
        return currentValues.projectAddress.trim() ? "" : "Enter the project address.";
      case "projectType":
        return currentValues.projectType ? "" : "Choose a project type.";
      case "drawings":
        return currentFiles.reduce((total, file) => total + file.size, 0) <= MAX_DRAWING_BYTES
          ? ""
          : "The total attachment size must be 15 MB or less.";
      case "message":
        return currentValues.message.trim() ? "" : "Enter a message.";
      default:
        return "";
    }
  };

  const handleBlur = (field: FieldName) => {
    if (!submittedRef.current || field === "drawings") return;
    const message = validateField(field, values, files);
    setErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    if (selected.length === 0) return;

    if (selected.some((file) => !/\.(pdf|dwg|jpe?g|png)$/i.test(file.name))) {
      setErrors((current) => ({ ...current, drawings: "Attach PDF, DWG, JPG or PNG files only." }));
      return;
    }

    const nextFiles = [...files, ...selected];
    if (nextFiles.reduce((total, file) => total + file.size, 0) > MAX_DRAWING_BYTES) {
      setErrors((current) => ({ ...current, drawings: "The total attachment size must be 15 MB or less." }));
      return;
    }

    setFiles(nextFiles);
    setErrors((current) => {
      const next = { ...current };
      delete next.drawings;
      return next;
    });
  };

  const sendInquiry = async (token: string | null) => {
    setSending(true);
    setSubmitError("");
    setTurnstileError("");

    try {
      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("company", values.company.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("project_address", values.projectAddress.trim());
      formData.append("project_type", values.projectType);
      formData.append("timeline", values.timeline.trim());
      formData.append("message", values.message.trim());
      formData.append("company_website", honeypotRef.current?.value ?? "");
      files.forEach((file) => formData.append("drawings", file));
      if (token) formData.append("cf-turnstile-response", token);

      if (import.meta.env.DEV) {
        await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
      } else {
        const response = await fetch("/api/contact", { method: "POST", body: formData });
        if (!response.ok) throw new Error(`Contact request failed with status ${response.status}.`);
      }

      navigate(`/thank-you?type=${values.projectType}`);
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      setSubmitError(`We couldn't send your inquiry. Please call ${SITE.phone.display} instead.`);
      setTurnstileToken("");
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetRef.current);
      }
    } finally {
      setSending(false);
    }
  };
  sendInquiryRef.current = sendInquiry;

  useEffect(() => {
    const requestedType: ProjectType =
      hash === "#bid" ? "commercial" : hash === "#estimate" ? "residential" : "";
    if (requestedType) updateValue("projectType", requestedType);

    if (hash !== "#inquiry" && hash !== "#estimate" && hash !== "#bid") return;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => fieldRefs.current.name?.focus({ preventScroll: true }));
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;

    let active = true;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (!active) return;
      if (!window.turnstile || !turnstileContainerRef.current) {
        setTurnstileError(`Security check could not load. Please call ${SITE.phone.display}.`);
        return;
      }
      turnstileWidgetRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        size: "flexible",
        appearance: "interaction-only",
        execution: "execute",
        callback: (token) => {
          setTurnstileToken(token);
          if (pendingSubmitRef.current) {
            pendingSubmitRef.current = false;
            void sendInquiryRef.current(token);
          }
        },
        "error-callback": () => {
          pendingSubmitRef.current = false;
          setSending(false);
          setTurnstileError(`Security check failed. Please call ${SITE.phone.display} instead.`);
        },
        "expired-callback": () => setTurnstileToken(""),
        "timeout-callback": () => {
          pendingSubmitRef.current = false;
          setSending(false);
          setTurnstileError(`Security check timed out. Please call ${SITE.phone.display} instead.`);
        },
      });
    };
    script.onerror = () => {
      if (active) setTurnstileError(`Security check could not load. Please call ${SITE.phone.display}.`);
    };
    document.head.append(script);

    return () => {
      active = false;
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetRef.current);
        turnstileWidgetRef.current = null;
      }
      script.remove();
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submittedRef.current = true;
    setSubmitted(true);
    setSubmitError("");

    const nextErrors: FieldErrors = {};
    for (const field of validationOrder) {
      const message = validateField(field, values, files);
      if (message) nextErrors[field] = message;
    }
    setErrors(nextErrors);
    const firstInvalid = validationOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      requestAnimationFrame(() => fieldRefs.current[firstInvalid]?.focus());
      return;
    }

    if (!TURNSTILE_SITE_KEY && !import.meta.env.DEV) {
      setTurnstileError(`Online inquiries are unavailable right now. Please call ${SITE.phone.display}.`);
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      if (!window.turnstile || !turnstileWidgetRef.current) {
        setTurnstileError(`Security check is still loading. Please call ${SITE.phone.display} if it doesn't load.`);
        return;
      }
      setTurnstileError("");
      pendingSubmitRef.current = true;
      setSending(true);
      window.turnstile.execute(turnstileWidgetRef.current);
      return;
    }

    void sendInquiry(turnstileToken || null);
  };

  const getFieldState = (field: FieldName) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onBlur: () => handleBlur(field),
  });

  return (
    <section
      className="contact-inquiry-section scroll-mt-28"
      id="inquiry"
      ref={inquiryRef}
      aria-labelledby="inquiry-title"
    >
      <h2 id="inquiry-title">Send an inquiry</h2>
      <p className="contact-form-intro">One form for homeowners and professionals. Fields marked * are required.</p>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {submitted && Object.keys(errors).length > 0 && (
          <div className="contact-error-summary" role="alert">
            <p>Please correct the following fields:</p>
            <ul>
              {validationOrder.filter((field) => errors[field]).map((field) => (
                <li key={field}>{fieldLabels[field]}: {errors[field]}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="company_website">Company website</label>
          <input
            ref={honeypotRef}
            id="company_website"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-form-grid">
          <Reveal className="field">
            <FieldLabel htmlFor="contact-name" required>Name</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.name = node; }}
              {...getFieldState("name")}
              className="field-input"
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={(event) => updateValue("name", event.currentTarget.value)}
              required
              aria-required="true"
            />
            <ErrorMessage id="name-error" message={errors.name} />
          </Reveal>

          <Reveal className="field" delay={0.05}>
            <FieldLabel htmlFor="contact-company" optional>Company / firm</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.company = node; }}
              {...getFieldState("company")}
              className="field-input"
              id="contact-company"
              name="company"
              autoComplete="organization"
              placeholder="Firm or company name"
              value={values.company}
              onChange={(event) => updateValue("company", event.currentTarget.value)}
            />
            <ErrorMessage id="company-error" message={errors.company} />
          </Reveal>

          <Reveal className="field" delay={0.1}>
            <FieldLabel htmlFor="contact-email" required>Email</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.email = node; }}
              {...getFieldState("email")}
              className="field-input"
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={values.email}
              onChange={(event) => updateValue("email", event.currentTarget.value)}
              required
              aria-required="true"
            />
            <ErrorMessage id="email-error" message={errors.email} />
          </Reveal>

          <Reveal className="field" delay={0.15}>
            <FieldLabel htmlFor="contact-phone" required>Phone</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.phone = node; }}
              {...getFieldState("phone")}
              className="field-input"
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(000) 000-0000"
              value={values.phone}
              onChange={(event) => updateValue("phone", event.currentTarget.value)}
              required
              aria-required="true"
            />
            <ErrorMessage id="phone-error" message={errors.phone} />
          </Reveal>

          <Reveal className="field contact-field--full" delay={0.2}>
            <FieldLabel htmlFor="contact-project-address" required>Project address</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.projectAddress = node; }}
              {...getFieldState("projectAddress")}
              className="field-input"
              id="contact-project-address"
              name="project_address"
              autoComplete="street-address"
              placeholder="Street, city"
              value={values.projectAddress}
              onChange={(event) => updateValue("projectAddress", event.currentTarget.value)}
              required
              aria-required="true"
            />
            <ErrorMessage id="projectAddress-error" message={errors.projectAddress} />
          </Reveal>

          <Reveal className="field" delay={0.25}>
            <FieldLabel htmlFor="contact-project-type" required>Project type</FieldLabel>
            <span className="select-wrap">
              <select
                ref={(node) => { fieldRefs.current.projectType = node; }}
                {...getFieldState("projectType")}
                className="field-input"
                id="contact-project-type"
                name="project_type"
                value={values.projectType}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  if (value === "" || value === "residential" || value === "commercial") {
                    updateValue("projectType", value);
                  }
                }}
                required
                aria-required="true"
              >
                <option value="" disabled>Residential or commercial</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
              </select>
              <span
                className="select-chevron"
                style={{ maskImage: `url("${chevronDown}")`, WebkitMaskImage: `url("${chevronDown}")` }}
                aria-hidden="true"
              />
            </span>
            <ErrorMessage id="projectType-error" message={errors.projectType} />
          </Reveal>

          <Reveal className="field" delay={0.3}>
            <FieldLabel htmlFor="contact-timeline" optional>Timeline</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.timeline = node; }}
              {...getFieldState("timeline")}
              className="field-input"
              id="contact-timeline"
              name="timeline"
              type="text"
              placeholder="When would you like to start?"
              value={values.timeline}
              onChange={(event) => updateValue("timeline", event.currentTarget.value)}
            />
            <ErrorMessage id="timeline-error" message={errors.timeline} />
          </Reveal>

          <Reveal className="field contact-field--full contact-drawings-field" delay={0.35}>
            <FieldLabel htmlFor="contact-drawings" optional>Drawings / Photos</FieldLabel>
            <input
              ref={(node) => { fieldRefs.current.drawings = node; }}
              className="field-file-input"
              id="contact-drawings"
              name="drawings"
              type="file"
              accept=".pdf,.dwg,.jpg,.jpeg,.png,image/jpeg,image/png,application/pdf"
              multiple
              aria-invalid={errors.drawings ? true : undefined}
              aria-describedby={errors.drawings ? "drawings-error" : undefined}
              onChange={handleFilesChange}
            />
            <label className="field-file-button" data-cursor="pointer" htmlFor="contact-drawings">Attach PDF, DWG, JPG or PNG  +</label>
            {files.length > 0 && (
              <ul className="uploaded-file-list">
                {files.map((file, index) => (
                  <li key={`${file.name}-${file.lastModified}-${index}`}>
                    <span>{file.name}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => {
                        setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
                        setErrors((current) => {
                          const next = { ...current };
                          delete next.drawings;
                          return next;
                        });
                      }}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <ErrorMessage id="drawings-error" message={errors.drawings} />
          </Reveal>

          <Reveal className="field contact-field--full" delay={0.4}>
            <FieldLabel htmlFor="contact-message" required>Message</FieldLabel>
            <textarea
              ref={(node) => { fieldRefs.current.message = node; }}
              {...getFieldState("message")}
              className="field-input"
              id="contact-message"
              name="message"
              rows={3}
              placeholder="Tell us about your project and your vision"
              value={values.message}
              onChange={(event) => updateValue("message", event.currentTarget.value)}
              required
              aria-required="true"
            />
            <ErrorMessage id="message-error" message={errors.message} />
          </Reveal>
        </div>

        {TURNSTILE_SITE_KEY && <div className="turnstile-slot" ref={turnstileContainerRef} />}
        {turnstileError && <p className="contact-submit-error" role="alert">{turnstileError}</p>}
        {submitError && <p className="contact-submit-error" role="alert">{submitError}</p>}

        <div className="contact-form-actions">
          <Button className="btn btn-primary contact-submit-button" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send inquiry"}
            {sending ? <span className="sending-dots" aria-hidden="true"><i /><i /><i /></span> : <span aria-hidden="true">→</span>}
          </Button>
          <p>Someone from our team will get back to you shortly.</p>
        </div>
      </form>
    </section>
  );
}

function ContactDetailsPanel() {
  return (
    <aside className="contact-details-panel">
      <SectionLabel dark>Contact</SectionLabel>
      <Reveal as="h1" className="page-title">Let&apos;s talk about your project.</Reveal>
      <p className="contact-panel-intro">Tell us more and someone from our team will get back to you shortly.</p>
      <dl className="contact-details">
        <DetailRow label="Phone">
          <a href={SITE.phone.href}>{SITE.phone.display}</a>
        </DetailRow>
        <DetailRow label="General">
          <a href={SITE.email.href}>{SITE.email.display}</a>
        </DetailRow>
        <DetailRow label="Office">
          <span className="contact-office-emails">
            {SITE.officeEmails.map((email) => <a href={email.href} key={email.display}>{email.display}</a>)}
          </span>
        </DetailRow>
        <DetailRow label="Hours">Monday – Friday, 9:00 AM – 5:00 PM</DetailRow>
        {SITE.offices.map((office) => (
          <DetailRow label={office.label} key={office.label}>
            <a href={office.maps} target="_blank" rel="noopener noreferrer">
              {office.lines[0]}<br />{office.lines[1]}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </DetailRow>
        ))}
      </dl>
      <ImageReveal className="contact-photo">
        <picture>
          <source srcSet={contactPhotoWebp} type="image/webp" />
          <Photo src={contactPhoto} alt="Renovated bathroom with a glass shower, dark textured tile wall and wood vanity" width="817" height="1020" loading="lazy" />
        </picture>
      </ImageReveal>
    </aside>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPreference();

  return (
    <section className="contact-faq">
      <div className="container-site contact-faq-layout">
        <div className="contact-faq-intro">
          <SectionLabel>FAQ</SectionLabel>
          <h2>Questions before you reach out?</h2>
          <p>
            Still not sure? Call <a href={SITE.phone.href}>{SITE.phone.display}</a> or email{" "}
            <a href={SITE.email.href}>{SITE.email.display}</a>.
          </p>
        </div>
        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-row" key={faq.question}>
              <h3>
                <button
                  type="button"
                  className="faq-question"
                  data-no-button-motion
                  id={`faq-question-${index + 1}`}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index + 1}`}
                  onClick={() => setOpenIndex((current) => current === index ? null : index)}
                >
                  {faq.question}
                  <motion.span
                    className="faq-icon"
                    aria-hidden="true"
                    initial={false}
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, ease: EASE }}
                  >+</motion.span>
                </button>
              </h3>
              <div id={`faq-answer-${index + 1}`} role="region" aria-labelledby={`faq-question-${index + 1}`} aria-hidden={openIndex !== index}>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0, transition: { duration: reducedMotion ? 0 : 0.3, ease: EASE } }}
                      transition={{ duration: reducedMotion ? 0 : 0.4, ease: EASE }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="faq-answer">
                        {(Array.isArray(faq.answer) ? faq.answer : [faq.answer]).map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: CONTACT.businessName,
  telephone: SITE.phone.href.replace(/^tel:/, ""),
  email: SITE.email.display,
  address: SITE.offices.map((office) => {
    const [addressLocality = "", regionAndPostalCode = ""] = office.lines[1].split(", ");
    const [addressRegion = "", postalCode = ""] = regionAndPostalCode.split(" ");

    return {
      "@type": "PostalAddress",
      streetAddress: office.lines[0],
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry: "US",
    };
  }),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: CONTACT.hoursSpecification.dayOfWeek.map(
      (day) => `https://schema.org/${day}`,
    ),
    opens: CONTACT.hoursSpecification.opens,
    closes: CONTACT.hoursSpecification.closes,
  },
  areaServed: CONTACT.areaServed,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: Array.isArray(faq.answer) ? faq.answer.join(" ") : faq.answer,
    },
  })),
};

function jsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function ContactPage() {
  return (
    <>
      <main className="contact-page" id="main-content">
        <section className="contact-main">
          <div className="container-site contact-layout">
            <ContactDetailsPanel />
            <InquiryForm />
          </div>
        </section>
        <FaqSection />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd) }} />
    </>
  );
}
