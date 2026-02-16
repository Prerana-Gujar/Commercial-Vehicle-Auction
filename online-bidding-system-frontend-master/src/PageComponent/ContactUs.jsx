


import { useState } from "react";
import axios from "axios";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    setStatus("Sending...");

    try {
      // Change URL to your backend endpoint
      const response = await axios.post("http://localhost:8080/api/contact", {
        name,
        email,
        message,
      });

      if (response.status === 200) {
        setStatus("Email sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch (error) {
      console.error(error);
      setStatus("Failed to send email. Try again later.");
    }
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        {/* Left Section - Info */}
        <div className="col-md-6">
          <h3 className="mb-3 text-color">Contact Us</h3>
          <p>
            We value your feedback, questions, and inquiries. Whether you need
            assistance with an order, have a suggestion, or simply want to
            connect, our team is here to help.
          </p>
          <p>
            Feel free to reach out to us using the contact details below or by
            filling out the form. We’ll respond as quickly as possible.
          </p>
          <hr />
          <p>
            <strong>Email:</strong> dummymailforpractice2025@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> +91 72005 56025
          </p>
          <p>
            <strong>Address:</strong> Pune, Maharashtra, India
          </p>
        </div>

        {/* Right Section - Form */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Get in Touch</h5>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Enter your message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Send Message
                </button>
              </form>

              {status && <p className="mt-3">{status}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
