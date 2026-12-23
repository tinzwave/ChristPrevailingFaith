"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/church";
import { WhatsAppIcon } from "./Icons";

const kinds = ["Prayer request", "Testimony", "Counselling", "First-time visit"] as const;

export default function PrayerForm() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("Prayer request");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Shalom, Apostle. My name is ${name.trim() || "a friend of the ministry"}.\n\n${kind}:\n${message.trim()}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="prayer-form" onSubmit={onSubmit}>
      <fieldset className="chips">
        <legend className="sr-only">What would you like to share?</legend>
        {kinds.map((k) => (
          <label key={k} className={`chip ${kind === k ? "is-active" : ""}`}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
            {k}
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Your name</span>
        <input
          type="text"
          autoComplete="name"
          placeholder="e.g. Blessing Okoro"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="field">
        <span>{kind === "Testimony" ? "Your testimony" : "How can we stand with you?"}</span>
        <textarea
          required
          rows={5}
          placeholder={
            kind === "Testimony"
              ? "Tell us what the Lord has done…"
              : "Share as much or as little as you'd like. It's kept in confidence."
          }
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <button type="submit" className="btn btn--gold btn--block">
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      <p className="form-note">This opens WhatsApp with your message ready. Nothing is stored on this website.</p>
    </form>
  );
}
