"use client";

import {useState, type FormEvent} from "react";
import styles from "./Accent.module.css";

type AccentProps = {
  title: string;
  text: string;
  placeholder: string;
  submit: string;
  success: string;
  note: string;
  emailLabel: string;
};

export function Accent({title, text, placeholder, submit, success, note, emailLabel}: AccentProps) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("email");
    if (!(input instanceof HTMLInputElement)) return;
    if (!/^\S+@\S+\.\S+$/.test(input.value)) {
      input.focus();
      input.setAttribute("aria-invalid", "true");
      return;
    }
    input.removeAttribute("aria-invalid");
    setSent(true);
  }

  return (
    <div className={styles.accent}>
      <div>
        <h2 className="t-md">{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>
      <div>
        {sent ? (
          <p className={styles.ok}>{success}</p>
        ) : (
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <input
              className={styles.input}
              type="email"
              name="email"
              placeholder={placeholder}
              aria-label={emailLabel}
              required
            />
            <button className="pill" type="submit">
              {submit}
            </button>
          </form>
        )}
        <p className={styles.note}>{note}</p>
      </div>
    </div>
  );
}
