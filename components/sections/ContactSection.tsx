import { contactData } from "@/content/site";

// Contact section with direct email and a minimal name, email, and message form.
export function ContactSection() {
  return (
    <section id="contact" className="section-space">
      <div className="reading-col space-y-6">
        <h2 className="type-h2 text-[var(--text)]">{contactData.heading}</h2>
        <p className="text-[var(--muted)]">{contactData.intro}</p>
        <p>
          <a href={`mailto:${contactData.email}`} className="accent-link">
            {contactData.email}
          </a>
        </p>

        <form className="surface-card p-6 space-y-4">
          <div>
            <label htmlFor="contact-name" className="type-small block mb-1.5 text-[var(--text)]">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="type-small block mb-1.5 text-[var(--text)]">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="type-small block mb-1.5 text-[var(--text)]">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button type="submit" className="btn-accent">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
