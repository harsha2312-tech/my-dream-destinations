import React from "react";

function Contact() {
  return (
    <div className="page contact">
      <h2>Contact Us 💌</h2>
      <p>We’d love to hear from you! Send your travel ideas or questions below.</p>
      <form style={{ marginTop: "20px" }}>
        <input type="text" placeholder="Your Name" required /> <br />
        <input type="email" placeholder="Your Email" required /> <br />
        <textarea placeholder="Message" rows="4" /> <br />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;