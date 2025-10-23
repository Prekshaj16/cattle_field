import "./Contact.css";
import { useState } from "react";

function Contact() {
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "65339e9f-8439-474e-bee8-01d74ea3b662"); // 🔑 Replace with your Web3Forms Access Key

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅Message Sent! We'll get back to you soon.");
      e.target.reset();
    } else {
      console.error("Error:", data);
      setResult("Failed to send message.");
    }
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>
      <div className="contact-container">
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="4" placeholder="Type your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        {/* ✅ Success/Error Message */}
        <p className="form-result">{result}</p>

        <div className="contact-info">
          <h3>Get In Touch With Us!</h3>
          <p><strong>Address:</strong> Plot No. 3,4 & 5, RavjiNagar Soc, Near Rander Water Works, Next to Botanical Garden,
            Morabhagal Bheshan Road, Ugat, Surat
          </p>
          <p><strong>Email:</strong> vishalpashuaahar@gmail.com</p>
          <p><strong>Contact Number:</strong> +91 99137 65997</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
