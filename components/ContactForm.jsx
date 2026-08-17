"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form className="simple-form contact-form" onSubmit={handleSubmit}>
      {sent && (
        <p className="success-message" role="status">
          Thanks! Your demonstration message is ready. It was not sent or
          stored anywhere.
        </p>
      )}

      <label htmlFor="contact-name">Full name</label>
      <input
        id="contact-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="contact-email">Email address</label>
      <input
        id="contact-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <label htmlFor="contact-message">Your message</label>
      <textarea
        id="contact-message"
        rows="6"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        required
      />

      <button className="primary-button" type="submit">
        Simulate Sending Message
      </button>
    </form>
  );
}
