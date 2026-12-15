import { contactData } from "@/content/site";

// Contact section with direct email and a minimal name, email, and message form skeleton.
export function ContactSection() {
  return (
    <section id="contact">
      <div>
        <h2>{contactData.heading}</h2>
        <p>{contactData.intro}</p>
        <p>
          <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
        </p>
        <form>
          <div>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" required />
          </div>
          <div>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" required />
          </div>
          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={4} required />
          </div>
          <button type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}
