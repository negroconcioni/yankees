"use client";

type NewsletterFormProps = {
  emailLabel: string;
  placeholder: string;
  submit: string;
};

export function NewsletterForm({emailLabel, placeholder, submit}: NewsletterFormProps) {
  return (
    <form className="foot-form" onSubmit={(event) => event.preventDefault()}>
      <label className="sr" htmlFor="footEmail">
        {emailLabel}
      </label>
      <input id="footEmail" type="email" placeholder={placeholder} />
      <button type="submit">{submit}</button>
    </form>
  );
}
