import "./Footer.css";
import { FaInstagram, FaWhatsapp, FaPhone, FaEnvelope } from "react-icons/fa";

function Footer() {
  const whatsappNumber = "+919913765997";
  const phoneNumber = "+919913765997";
  const emailAddress = "vishalpashuaahar@gmail.com";
  const prefilledSubject = "Inquiry about Products";
  const prefilledBody = "Hello Vishal Pashu Aahar Team,\n\nI would like to know more about your products.\n\nThank you!";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(prefilledBody)}`;
  const callLink = `tel:${phoneNumber}`;
  
  // ✅ Gmail Compose Link
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${encodeURIComponent(
    prefilledSubject
  )}&body=${encodeURIComponent(prefilledBody)}`;

  return (
    <footer className="footer">
      <div className="socials">
        <a
          href="https://www.instagram.com/vishalpashuaahar?igsh=dHc3Z2x4ejB0dGR2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
        </a>
        <a href={callLink}>
          <FaPhone />
        </a>
        <a href={gmailLink} target="_blank" rel="noopener noreferrer">
          <FaEnvelope />
        </a>
      </div>
      <p>© 2025 Vishal Pashu Aahar. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
