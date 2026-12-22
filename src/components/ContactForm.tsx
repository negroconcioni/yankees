"use client";

import {useState, type FormEvent} from "react";
import {useTranslations} from "next-intl";
import styles from "@/components/Contacto.module.css";
import {
  consultaErrorKey,
  consultaSchema,
  interestValues,
  type Interest,
  type Length,
  type MonthOption,
} from "@/lib/consulta-schema";

const interestLabels = {
  golf: "interestGolf",
  polo: "interestPolo",
  vino: "interestWine",
  acompanantes: "interestCompanion",
  "a-medida": "interestCustom",
  extension: "interestExtension",
  pesca: "interestFishing",
} as const;

type ContactFormProps = {
  months: MonthOption[];
  initialInterest: Interest | null;
  initialLength: Length | null;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  from: string;
  interests: Interest[];
  length: Length;
  when: string;
  players: string;
  companions: string;
  message: string;
};

function initialState(
  months: MonthOption[],
  initialInterest: Interest | null,
  initialLength: Length | null,
): FormState {
  return {
    name: "",
    email: "",
    phone: "",
    from: "",
    interests: initialInterest ? [initialInterest] : [],
    length: initialLength ?? "7",
    when: months[0]?.value ?? "tbd",
    players: "2",
    companions: "0",
    message: "",
  };
}

export function ContactForm({months, initialInterest, initialLength}: ContactFormProps) {
  const t = useTranslations("contact");
  const [form, setForm] = useState(() => initialState(months, initialInterest, initialLength));
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({...current, [key]: value}));
  }

  function toggleInterest(interest: Interest) {
    setForm((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = consultaSchema.safeParse(form);
    if (!parsed.success) {
      setError(t(consultaErrorKey(parsed.error)));
      return;
    }

    console.log(parsed.data);
    setError(null);
    setSent(true);
    setForm(initialState(months, initialInterest, initialLength));
  }

  if (sent) {
    return (
      <div>
        <h2 className="t-md">{t("okTitle")}</h2>
        <p className={styles.okText}>{t("okText")}</p>
        <button className="ghost" type="button" onClick={() => setSent(false)}>
          {t("again")} <span className="arr">→</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.label}>{t("name")}</span>
          <input
            className={styles.input}
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("email")}</span>
          <input
            className={styles.input}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("phone")}</span>
          <input
            className={styles.input}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("from")}</span>
          <input
            className={styles.input}
            name="from"
            placeholder={t("fromPlaceholder")}
            value={form.from}
            onChange={(event) => update("from", event.target.value)}
          />
        </label>
        <fieldset className={`${styles.field} ${styles.full} ${styles.interests}`}>
          <legend className={styles.label}>{t("interests")}</legend>
          <div className={styles.chips}>
            {interestValues.map((interest) => (
              <label className={styles.chip} key={interest}>
                <input
                  type="checkbox"
                  name="interest"
                  value={interest}
                  checked={form.interests.includes(interest)}
                  onChange={() => toggleInterest(interest)}
                />
                {t(interestLabels[interest])}
              </label>
            ))}
          </div>
        </fieldset>
        <label className={styles.field}>
          <span className={styles.label}>{t("length")}</span>
          <select
            className={styles.input}
            name="length"
            value={form.length}
            onChange={(event) => update("length", event.target.value as Length)}
          >
            <option value="7">{t("length7")}</option>
            <option value="10">{t("length10")}</option>
            <option value="tbd">{t("lengthTbd")}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("when")}</span>
          <select
            className={styles.input}
            name="when"
            value={form.when}
            onChange={(event) => update("when", event.target.value)}
          >
            <option value="tbd">{t("whenTbd")}</option>
            {months.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("players")}</span>
          <input
            className={styles.input}
            name="players"
            type="number"
            min={0}
            max={12}
            inputMode="numeric"
            value={form.players}
            onChange={(event) => update("players", event.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t("companions")}</span>
          <input
            className={styles.input}
            name="companions"
            type="number"
            min={0}
            max={12}
            inputMode="numeric"
            value={form.companions}
            onChange={(event) => update("companions", event.target.value)}
          />
        </label>
        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>{t("message")}</span>
          <textarea
            className={styles.input}
            name="message"
            placeholder={t("messagePlaceholder")}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
          />
        </label>
      </div>
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
      <div className={styles.formFoot}>
        <span className={styles.note}>{t("noPay")}</span>
        <button className="pill" type="submit">
          {t("submit")} <span className="arr">→</span>
        </button>
      </div>
    </form>
  );
}
