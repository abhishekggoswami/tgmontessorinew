"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8593-940777\n+91 86082 63119\n+91 88918 88388",
  },
  {
    icon: Mail,
    label: "Email",
    value: "tgmontindia@gmail.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Fri: 9:00 AM – 6:00 PM\nSat: 10:00 AM – 4:00 PM\nSunday: Closed",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "TG Montessori\nEducation District\nDelhi, India",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "#FAF8F5", fontFamily: "var(--font-dm-sans), sans-serif" }}
    >
      {/* Top nav bar */}
      <header className="sticky top-0 z-40 flex items-center gap-8 px-6 py-4 md:px-12"
        style={{
          background: "rgba(250,248,245,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #E2D9CE",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest transition-opacity hover:opacity-60 flex-shrink-0"
          style={{ color: "#3a2210", letterSpacing: "0.1em" }}
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Back
        </Link>

        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/tg-montessori-logo.png"
            alt="TG Montessori"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span
            className="whitespace-nowrap text-base tracking-wide"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 600,
              color: "#3a2210",
            }}
          >
            TG Montessori
          </span>
        </Link>
      </header>

      {/* Hero strip */}
      <section className="relative overflow-hidden px-6 py-20 text-center md:py-28">
        {/* Background toy image — subtle */}
        <Image
          src="/images/toy-pink-tower.png"
          alt=""
          width={180}
          height={360}
          className="pointer-events-none absolute -left-8 bottom-0 opacity-[0.07] select-none"
          aria-hidden="true"
        />
        <Image
          src="/images/toy-triangle-box.png"
          alt=""
          width={200}
          height={180}
          className="pointer-events-none absolute -right-6 top-4 opacity-[0.07] select-none"
          aria-hidden="true"
        />

        <p
          className="mb-3 text-xs uppercase tracking-[0.35em]"
          style={{ color: "#c8873a" }}
        >
          Get in Touch
        </p>
        <h1
          className="text-5xl md:text-7xl"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 600,
            color: "#1e0f05",
            lineHeight: 1.08,
            letterSpacing: "-0.01em",
          }}
        >
          Let&apos;s Talk
        </h1>
        <p
          className="mx-auto mt-5 max-w-md text-base leading-relaxed"
          style={{ color: "#7a5c40" }}
        >
          Whether you have a question about our products, a school partnership enquiry,
          or simply want to say hello — we&apos;d love to hear from you.
        </p>
      </section>

      {/* Main grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">

          {/* Left — contact info */}
          <div className="flex flex-col gap-6">
            {/* Card */}
            <div
              className="rounded-3xl p-8"
              style={{ background: "#F0E9DF", border: "1px solid #E2D9CE" }}
            >
              <p
                className="mb-6 text-xs uppercase tracking-[0.3em]"
                style={{ color: "#c8873a" }}
              >
                Contact Details
              </p>
              <div className="flex flex-col gap-7">
                {contactInfo.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                      style={{ background: "#2e1a0e" }}
                    >
                      <Icon size={15} color="#f5ece2" strokeWidth={1.8} />
                    </span>
                    <div>
                      <p
                        className="mb-0.5 text-xs uppercase tracking-widest"
                        style={{ color: "#9a7c5a" }}
                      >
                        {label}
                      </p>
                      <p
                        className="text-sm leading-relaxed whitespace-pre-line"
                        style={{ color: "#2e1a0e" }}
                      >
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Toy image accent */}
            <div
              className="relative overflow-hidden rounded-3xl p-8 flex items-center justify-center"
              style={{ background: "#2e1a0e", minHeight: "200px" }}
            >
              <Image
                src="/images/toy-geometric-solids.png"
                alt="Geometric Solids Toy"
                width={200}
                height={160}
                className="relative z-10 opacity-80"
              />
              <p
                className="absolute bottom-6 left-0 right-0 text-center text-xs uppercase tracking-[0.3em]"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Handcrafted for Curious Minds
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div
            className="rounded-3xl p-8 md:p-10"
            style={{ background: "#FFFFFF", border: "1px solid #E2D9CE" }}
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-16 gap-4">
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ background: "#F0E9DF" }}
                >
                  <Mail size={28} color="#c8873a" strokeWidth={1.5} />
                </span>
                <h2
                  className="text-3xl"
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontWeight: 600,
                    color: "#1e0f05",
                  }}
                >
                  Message Sent
                </h2>
                <p className="max-w-xs text-sm leading-relaxed" style={{ color: "#7a5c40" }}>
                  Thank you for reaching out. We typically respond within 1 business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs uppercase tracking-widest underline underline-offset-4"
                  style={{ color: "#c8873a" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <>
                <p
                  className="mb-7 text-xs uppercase tracking-[0.3em]"
                  style={{ color: "#c8873a" }}
                >
                  Send a Message
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Full Name"
                      name="name"
                      type="text"
                      placeholder="Aarav Sharma"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <Field
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="aarav@school.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Field
                    label="Phone (optional)"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-xs uppercase tracking-widest"
                      style={{ color: "#9a7c5a" }}
                    >
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="resize-none rounded-xl px-4 py-3 text-sm outline-none transition-all"
                      style={{
                        background: "#FAF8F5",
                        border: "1px solid #E2D9CE",
                        color: "#2e1a0e",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group relative mt-2 overflow-hidden rounded-full py-3.5 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                    style={{
                      background: "#2e1a0e",
                      color: "#f5ece2",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    <span
                      className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-white/10 transition-transform duration-700 group-hover:translate-x-[200%]"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">Send Message</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* Reusable input field */
function Field({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-xs uppercase tracking-widest"
        style={{ color: "#9a7c5a" }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="rounded-xl px-4 py-3 text-sm outline-none transition-all"
        style={{
          background: "#FAF8F5",
          border: "1px solid #E2D9CE",
          color: "#2e1a0e",
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      />
    </div>
  );
}
