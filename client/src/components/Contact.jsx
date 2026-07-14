import { useState } from "react";
function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");
  const handleSubmit = async () => {
  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
}
  const response = await fetch("http://localhost:5000/contact", {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      name,
      email,
      message,
    }),

  });

  const data = await response.text();

  setSuccess(data);
  setName("");
  setEmail("");
  setMessage("");
  
  setTimeout(() => {
    setSuccess("");
}, 3000);

};
    return (
    <section className="contact" id="contact">

      <h1>Contact Me</h1>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p><strong>Email:</strong> hrishithakadthiyar@gmail.com</p>

          <p><strong>Phone:</strong> +91 7795641671</p>

          <p><strong>Location:</strong> Belthangady, Karnataka,India</p>

          <p>
            I am actively looking for Frontend Developer internship and
            full-time opportunities.
          </p>

        </div>

        <div className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <button onClick={handleSubmit}>
            Send Message</button>
          {success && (
    <p
        style={{
            color: "green",
            marginTop: "15px",
            fontWeight: "bold",
        }}
    >
        {success}
    </p>
)}
        </div>

      </div>

    </section>
  );
}

export default Contact;