
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs.sendForm(
      "service_e90fzfk",
      "template_9ne0sxn",
      e.target,
      {
        publicKey: "-TflmZST1s-HG-1xm",
      }
    )
    .then(() => {
      setStatus("Message sent successfully!");
      e.target.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      setStatus("Message could not be sent. Please try again.");
    })
    .finally(() => {
      setLoading(false);
    });
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <span>LET'S CONNECT</span>
        <h2>Have a Project in <span>Mind?</span></h2>
        <p>
          Let's discuss your ideas and build something
          amazing together.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Talk Business.</h3>
          <p>
            Have a question or need a digital solution?
            We would love to hear from you.
          </p>

          <div className="contact-detail">
  <span>Email</span>
  <p>
    <a href="mailto:roqveta.digital@gmail.com">
      roqveta.digital@gmail.com
    </a>
  </p>
</div>

          

          <div className="contact-detail">
            <span>Location</span>
            <p>India</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={sendEmail}>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Project Subject"
            required
          />

          <textarea
            name="message"
            placeholder="Tell us about your project..."
            rows="5"
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message →"}
          </button>

          {status && <p role="status">{status}</p>}
        </form>

      </div>
    </section>
  );
}

export default Contact;
