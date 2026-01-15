import React, { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;

    if (!name || !email || !subject || !message) {
      setStatus("❌ Please fill all fields.");
      return;
    }

    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=bogeprathmesh@gmail.com&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.open(gmailURL, "_blank");

    e.target.reset();
    setStatus("✅ Redirected to Gmail.");
  };

  return (
    <section className="contact-section" id="contact">
      <h2>Contact Me</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" />
        <input name="email" type="email" placeholder="Your Email" />
        <input name="subject" placeholder="Subject" />
        <textarea name="message" placeholder="Message"></textarea>

        <button type="submit">Send Message</button>
      </form>

      {status && <p className="form-status">{status}</p>}
    </section>
  );
}

export default Contact;
