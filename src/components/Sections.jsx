import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  profile,
  marqueeItems,
  services,
  experiences,
  skillGroups,
  projects,
  stats,
} from "../constants";
import emailjs from "@emailjs/browser";

// EmailJS keys: VITE_* names (local .env) or the EMAILJS_* names set in Vercel
const env = import.meta.env;
const EMAILJS = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID || env.EMAILJS_SERVICE_ID,
  templateId: env.VITE_EMAILJS_TEMPLATE_ID || env.EMAILJS_TEMPLATE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY || env.EMAILJS_API_PUBLIC_KEY,
};

/* ── SHARED SECTION HEADER ── */
function SectionHeader({ num, title }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal flex items-baseline gap-6 mb-12 md:mb-20">
      <span
        className="font-mono text-xs tracking-widest"
        style={{ color: "var(--sage)" }}
      >
        {num}
      </span>
      <h2
        className="font-serif font-bold leading-none"
        style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "var(--ink)" }}
      >
        {title}
      </h2>
      <div
        className="flex-1 h-px"
        style={{
          background: "linear-gradient(to right,var(--border),transparent)",
          marginBottom: ".35rem",
        }}
      />
    </div>
  );
}

/* ── MARQUEE ── */
export function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden py-3" style={{ background: "var(--sage)" }}>
      <div className="flex gap-10 w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs tracking-widest uppercase whitespace-nowrap flex items-center gap-10"
            style={{ color: "rgba(247,243,236,.75)" }}
          >
            {item}
            <span style={{ color: "rgba(247,243,236,.4)", fontSize: ".5rem" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── ABOUT ── */
export function About() {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal(100);
  return (
    <section
      id="about"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <SectionHeader num="01" title="About" />
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          <div ref={leftRef} className="reveal">
            <p
              className="font-mono uppercase mb-8"
              style={{
                fontSize: ".6875rem",
                letterSpacing: ".18em",
                color: "var(--sage)",
              }}
            >
              Who I am
            </p>
            <p
              className="font-serif font-semibold italic"
              style={{
                fontSize: "clamp(1.5rem,2.5vw,2rem)",
                fontStyle: "italic",
                lineHeight: "1.45",
                color: "var(--ink)",
                borderLeft: "3px solid var(--sage)",
                paddingLeft: "1.5rem",
                marginBottom: "2.5rem",
              }}
            >
              {profile.quote}
            </p>
            <div
              className="space-y-5"
              style={{
                fontSize: "1rem",
                lineHeight: 1.85,
                color: "var(--ink2)",
              }}
            >
              {profile.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {profile.openToWork && (
            <div
              className="inline-flex items-center gap-2 mt-8 px-4 py-2 font-mono text-xs tracking-widest uppercase"
              style={{
                background: "var(--sage-light)",
                border: "1px solid rgba(92,122,90,.3)",
                color: "var(--sage2)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{
                  background: "var(--sage)",
                  boxShadow: "0 0 8px var(--sage)",
                }}
              />
              Open to new opportunities
            </div>
            )}
          </div>

          <div ref={rightRef} className="reveal">
            <p
              className="font-mono uppercase mb-6"
              style={{
                fontSize: ".6875rem",
                letterSpacing: ".18em",
                color: "var(--sage)",
              }}
            >
              What I do
            </p>
            <div>
              {services.map((s) => (
                <div
                  key={s.num}
                  className="flex items-center gap-5 py-5 border-b group transition-all duration-200 hover:pl-2"
                  style={{ borderColor: "var(--border)", cursor: "default" }}
                >
                  <span
                    className="font-mono w-8"
                    style={{
                      fontSize: ".6875rem",
                      letterSpacing: ".15em",
                      color: "var(--sage)",
                    }}
                  >
                    {s.num}
                  </span>
                  <span
                    className="flex-1 font-semibold"
                    style={{ fontSize: "1.0625rem", color: "var(--ink)" }}
                  >
                    {s.title}
                  </span>
                  <span
                    className="font-mono uppercase px-2 py-0.5"
                    style={{
                      fontSize: ".575rem",
                      letterSpacing: ".1em",
                      color: "var(--sage2)",
                      background: "var(--sage-light)",
                    }}
                  >
                    {s.badge}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="grid grid-cols-3 mt-10"
              style={{ border: "1px solid var(--border)" }}
            >
              {stats.map(([n, l]) => (
                <div
                  key={l}
                  className="p-4 md:p-6 border-r last:border-r-0"
                  style={{ borderColor: "var(--border)" }}
                >
                  <p
                    className="font-serif font-bold mb-1"
                    style={{
                      fontSize: "clamp(2rem,6vw,2.75rem)",
                      fontWeight: 700,
                      lineHeight: 1,
                      color: "var(--sage)",
                    }}
                  >
                    {n}
                  </p>
                  <p
                    className="font-mono uppercase"
                    style={{
                      fontSize: ".575rem",
                      letterSpacing: ".15em",
                      color: "var(--ink3)",
                    }}
                  >
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── EXPERIENCE ── */
export function Experience() {
  return (
    <section
      id="experience"
      className="border-t"
      style={{ borderColor: "var(--border)", background: "var(--cream2)" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <SectionHeader num="02" title="Experience" />
        <div>
          {experiences.map((exp, i) => (
            <ExperienceItem key={exp.date + exp.title} exp={exp} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ exp, delay }) {
  const ref = useScrollReveal(delay);
  return (
              <div
                ref={ref}
                className="reveal grid md:grid-cols-[220px_1fr] gap-6 md:gap-14 py-10 md:py-14 border-b transition-all duration-300"
                style={{
                  borderColor: "var(--border)",
                  paddingLeft: "1rem",
                  marginLeft: "-1rem",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "inset 3px 0 0 var(--sage)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
              >
                <div>
                  <p
                    className="font-mono tracking-widest mb-2"
                    style={{
                      fontSize: ".6875rem",
                      color: "var(--sage)",
                      letterSpacing: ".12em",
                    }}
                  >
                    {exp.date}
                  </p>
                  <p
                    className="font-medium mb-1"
                    style={{
                      fontSize: ".9375rem",
                      color: "var(--ink2)",
                      lineHeight: 1.5,
                    }}
                  >
                    {exp.company}
                  </p>
                  <p
                    className="font-mono text-xs"
                    style={{ color: "var(--ink3)" }}
                  >
                    {exp.country}
                  </p>
                </div>
                <div>
                  <h3
                    className="font-serif font-bold"
                    style={{
                      fontSize: "clamp(1.375rem,2.5vw,2rem)",
                      fontWeight: 700,
                      lineHeight: 1.2,
                      color: "var(--ink)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {exp.title}
                  </h3>
                  <ul className="space-y-3">
                    {exp.points.map((pt, j) => (
                      <li
                        key={j}
                        className="flex gap-4"
                        style={{
                          fontSize: ".9375rem",
                          lineHeight: 1.7,
                          color: "var(--ink2)",
                        }}
                      >
                        <span
                          className="font-mono text-xs mt-0.5 shrink-0"
                          style={{ color: "var(--sage)" }}
                        >
                          —
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
  );
}

/* ── SKILLS ── */
function SkillCard({ name, icon, color, variant = "plain" }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center gap-2 py-6 px-3 border-r border-b transition-colors duration-200"
      style={{
        borderColor: "var(--border)",
        background: hovered ? "var(--sage-light)" : "transparent",
        cursor: "default",
      }}
    >
      <i
        className={`devicon-${icon}-${variant} text-4xl transition-all duration-300`}
        style={{
          color: hovered ? color : "var(--ink3)",
          filter: hovered ? "grayscale(0)" : "grayscale(1)",
          transform: hovered ? "translateY(-2px) scale(1.1)" : "none",
        }}
      />
      <span
        className="font-mono text-center leading-tight transition-colors duration-200"
        style={{
          fontSize: ".6rem",
          letterSpacing: ".1em",
          textTransform: "uppercase",
          color: hovered ? "var(--ink2)" : "var(--ink3)",
        }}
      >
        {name}
      </span>
    </div>
  );
}

export function Skills() {
  const ref = useScrollReveal();
  return (
    <section
      id="skills"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <SectionHeader num="03" title="Skills" />
        <div ref={ref} className="reveal space-y-6">
          {skillGroups.map((g) => (
            <div
              key={g.cat}
              style={{ border: "1px solid var(--border)", overflow: "hidden" }}
            >
              <div
                className="px-5 py-3 font-mono text-xs tracking-widest uppercase"
                style={{
                  color: "var(--sage)",
                  background: "var(--sage-light)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {g.cat}
              </div>
              {g.items.every((item) => item.icon) ? (
              <div
                className="grid"
                style={{
                  gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
                }}
              >
                {g.items.map((item) => (
                  <SkillCard key={item.name} {...item} />
                ))}
              </div>
              ) : (
              <div className="flex flex-wrap gap-2 p-5">
                {g.items.map((item) => (
                  <span
                    key={item.name}
                    className="font-mono uppercase px-3 py-1.5"
                    style={{
                      fontSize: ".65rem",
                      letterSpacing: ".1em",
                      color: "var(--ink2)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PROJECTS ── */
export function Projects() {
  return (
    <section
      id="projects"
      className="border-t"
      style={{ borderColor: "var(--border)", background: "var(--cream2)" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <SectionHeader num="04" title="Projects" />
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.num} p={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, delay }) {
  const ref = useScrollReveal(delay);
  return (
              <div
                ref={ref}
                className="reveal group relative flex flex-col gap-5 p-7 md:p-9 overflow-hidden transition-all duration-300"
                style={{
                  background:
                    "var(--card-bg, linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.04)))",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "0 2px 20px rgba(30,28,24,.05)",
                  clipPath:
                    "polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(92,122,90,.5)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 40px rgba(92,122,90,.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow =
                    "0 2px 20px rgba(0,0,0,.08)";
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 55% 55% at 25% 20%,var(--sage-glow),transparent)",
                  }}
                />
                <div
                  className="absolute top-0 right-0 w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    borderLeft: "1px solid var(--sage)",
                    borderBottom: "1px solid var(--sage)",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 pointer-events-none"
                  style={{ background: "var(--sage)" }}
                />

                <p
                  className="font-mono"
                  style={{
                    fontSize: ".6875rem",
                    letterSpacing: ".15em",
                    color: "var(--sage)",
                  }}
                >
                  {p.num} /
                </p>
                <h3
                  className="font-serif font-bold"
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    color: "var(--ink)",
                  }}
                >
                  {p.name}
                </h3>
                <p
                  className="flex-1"
                  style={{
                    fontSize: ".9375rem",
                    lineHeight: 1.7,
                    color: "var(--ink2)",
                  }}
                >
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono uppercase px-2.5 py-1"
                      style={{
                        fontSize: ".6rem",
                        letterSpacing: ".1em",
                        color: "var(--sage2)",
                        background: "var(--sage-light)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                <a
                  href={p.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-200"
                  style={{ color: "var(--sage)", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--sage2)";
                    e.currentTarget.style.gap = ".9rem";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--sage)";
                    e.currentTarget.style.gap = ".5rem";
                  }}
                >
                  {p.link.label} →
                </a>
                )}
              </div>
  );
}

/* ── CONTACT ── */
export function Contact() {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal(100);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    emailjs
      .send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_name: profile.firstName,
          to_email: profile.email,
          reply_to: form.email,
        },
        EMAILJS.publicKey,
      )
      .then(() => {
        setLoading(false);
        setSuccess(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSuccess(false), 5000);
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setLoading(false);
        setError(true);
      });
  };

  return (
    <section
      id="contact"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <SectionHeader num="05" title="Contact" />
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          <div ref={leftRef} className="reveal">
            <h3
              className="font-serif font-bold leading-none mb-6"
              style={{
                fontSize: "clamp(2.5rem,5vw,4.5rem)",
                fontWeight: 700,
                lineHeight: 1,
                color: "var(--ink)",
                letterSpacing: "-.02em",
                marginBottom: "1.5rem",
              }}
            >
              Let's build
              <br />
              something
              <em
                className="block"
                style={{ fontStyle: "italic", color: "var(--sage)" }}
              >
                together.
              </em>
            </h3>
            <p
              className="max-w-sm mb-10"
              style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "var(--ink2)",
              }}
            >
              Have a project, an opportunity, or just want to say hi? Drop me a
              message and I'll get back to you.
            </p>
            <div className="flex flex-col gap-3">
              {[
                {
                  label: profile.githubLabel,
                  href: profile.github,
                  icon: (
                    <svg
                      width="14"
                      height="14"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  ),
                },
                {
                  label: profile.email,
                  href: `mailto:${profile.email}`,
                  icon: (
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                      />
                    </svg>
                  ),
                },
              ].map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 font-mono text-xs tracking-widest transition-colors duration-200"
                  style={{ color: "var(--ink3)", textDecoration: "none" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--sage)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--ink3)")
                  }
                >
                  {icon}
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div ref={rightRef} className="reveal">
            <form
              onSubmit={handleSubmit}
              className="btn-clip-lg p-6 md:p-11"
              style={{
                background: "var(--surface-card)",
                border: "1px solid var(--border)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 4px 30px rgba(30,28,24,.06)",
              }}
            >
              {[
                {
                  label: "Your Name",
                  type: "text",
                  key: "name",
                  ph: "Jane Smith",
                },
                {
                  label: "Your Email",
                  type: "email",
                  key: "email",
                  ph: "jane@example.com",
                },
              ].map(({ label, type, key, ph }) => (
                <div key={key} className="mb-8">
                  <label
                    className="block font-mono text-xs tracking-widest uppercase mb-2"
                    style={{ color: "var(--sage)" }}
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    placeholder={ph}
                    required
                    className="w-full font-sans text-base outline-none transition-colors duration-200"
                    style={{
                      background: "var(--surface-input)",
                      border: "1px solid var(--border)",
                      color: "var(--ink)",
                      padding: ".75rem 1rem",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "var(--sage)";
                      e.target.style.background = "var(--sage-light)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--border)";
                      e.target.style.background = "var(--surface-input)";
                    }}
                  />
                </div>
              ))}
              <div className="mb-8">
                <label
                  className="block font-mono text-xs tracking-widest uppercase mb-2"
                  style={{ color: "var(--sage)" }}
                >
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me what you're working on…"
                  rows={4}
                  required
                  className="w-full font-sans text-base outline-none transition-colors duration-200"
                  style={{
                    background: "var(--surface-input)",
                    border: "1px solid var(--border)",
                    color: "var(--ink)",
                    padding: ".75rem 1rem",
                    resize: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--sage)";
                    e.target.style.background = "var(--sage-light)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border)";
                    e.target.style.background = "var(--surface-input)";
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-clip w-full py-4 font-mono text-xs font-bold tracking-widest uppercase transition-colors duration-200"
                style={{
                  background: "var(--sage)",
                  color: "var(--cream)",
                  border: "none",
                  cursor: "none",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--sage3)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "var(--sage)")
                }
              >
                {loading ? "Sending…" : "Send Message"}
              </button>
              {success && (
                <p
                  className="font-mono text-xs tracking-widest text-center mt-4"
                  style={{ color: "var(--sage2)" }}
                >
                  ✓ Message sent — talk soon.
                </p>
              )}
              {error && (
                <p
                  className="font-mono text-xs tracking-widest text-center mt-4"
                  style={{ color: "#c94a4a" }}
                >
                  Couldn't send — please email me at {profile.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER ── */
export function Footer() {
  return (
    <footer
      className="border-t flex flex-col sm:flex-row justify-between items-center gap-4 px-6 md:px-14 py-7"
      style={{ borderColor: "var(--border)", background: "var(--cream3)" }}
    >
      <p
        className="font-mono text-xs tracking-widest"
        style={{ color: "var(--ink3)" }}
      >
        © {new Date().getFullYear()} {profile.name}. Crafted with care.
      </p>
      <div className="flex gap-8">
        {[
          ["GitHub", profile.github],
          ["Email", `mailto:${profile.email}`],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="font-mono text-xs tracking-widest transition-colors duration-200"
            style={{ color: "var(--ink3)", textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--sage)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink3)")}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
