import { useEffect, useState, type FormEvent } from "react";
import { Copy, Check } from "lucide-react";
import { email, social } from "./content";
const direct = import.meta.env.VITE_DIRECT_CONTACT === "true";
function Manila() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      Manila ·{" "}
      {now.toLocaleTimeString("en-PH", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  );
}
function Field({
  label,
  id,
  min = 1,
  max,
}: {
  label: string;
  id: string;
  min?: number;
  max: number;
}) {
  const [issue, tell] = useState("");
  function check(el: HTMLInputElement | HTMLTextAreaElement) {
    const msg =
      el.value.trim().length < min
        ? min === 1
          ? "This field is required."
          : "Enter at least " + min + " characters."
        : el.validity.typeMismatch
          ? "Enter a valid email address."
          : "";
    el.setCustomValidity(msg);
    tell(msg);
  }
  const props = {
    required: true,
    maxLength: max,
    minLength: min,
    name: id,
    "aria-invalid": !!issue,
    "aria-describedby": id + "-error",
  };
  return (
    <label>
      {label}
      {id === "message" ? (
        <textarea
          rows={3}
          {...props}
          onChange={(e) => check(e.target)}
          onBlur={(e) => check(e.target)}
        />
      ) : (
        <input
          type={id === "email" ? "email" : "text"}
          autoComplete={id === "subject" ? "off" : id}
          {...props}
          onBlur={(e) => check(e.target)}
          onChange={(e) => check(e.target)}
        />
      )}
      <span className="issue" aria-live="polite" id={id + "-error"}>
        {issue}
      </span>
    </label>
  );
}
export default function Contact() {
  const [copied, set] = useState(false),
    [state, status] = useState(""),
    [draft, backup] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      status("Email copied");
      set(true);
      setTimeout(() => set(false), 2200);
    } catch {
      status("Select the email address above to copy it.");
    }
  }
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    if (!data.name.trim() || data.message.trim().length < 10) {
      status("Enter your name and at least 10 characters in your message.");
      return;
    }
    const url =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(data.subject) +
      "&body=" +
      encodeURIComponent(data.message + "\n\n" + data.name + "\n" + data.email);
    backup("");
    if (!direct) {
      status(
        "Send the draft in your email app. If it didn’t open, use the address above.",
      );
      window.location.href = url;
      return;
    }
    status("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok || !(await r.json()).ok) throw Error();
      status("Message submitted. Thank you!");
      form.reset();
    } catch {
      status("Could not send. You can open an email draft instead.");
      backup(url);
    }
  }
  return (
    <>
      <section id="contact" className="section contact">
        <h2 className="reveal">
          Let’s build <span>something.</span>
        </h2>
        <div className="contactGrid">
          <div>
            <p>Available for projects and opportunities.</p>
            <div className="email">
              <a href={"mailto:" + email}>{email}</a>
              <button
                onClick={copy}
                aria-label={copied ? "Copied" : "Copy email"}
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            {social.map((s) => (
              <a className="action" key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
          <form onSubmit={send}>
            <Field id="name" label="Name" max={100} />
            <Field id="email" label="Email" max={254} />
            <Field id="subject" label="Subject" max={140} />
            <Field id="message" label="Message" min={10} max={4000} />
            <input hidden name="website" autoComplete="off" />
            <button className="action magnetic" disabled={state === "Sending…"}>
              {direct ? "Send message" : "Open email draft"}
            </button>
            <p role="status">{state}</p>
            {draft && (
              <a href={draft} className="action">
                Open email draft
              </a>
            )}
          </form>
        </div>
      </section>
      <footer className="line">
        © {new Date().getFullYear()} Jhon Guiller Barenio
        <Manila />
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
