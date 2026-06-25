import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaWhatsapp
} from "react-icons/fa";

export default function Contact() {
  const formRef = useRef();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError(false);

    emailjs
      .sendForm(
        "service_eludi2d",
        "template_7ndhtj9",
        formRef.current,
        "yH7uaKHbv4PzwBb4I"
      )
      .then(
        () => {
          setSent(true);
          formRef.current.reset();
        },
        () => {
          setError(true);
        }
      )
      .finally(() => setLoading(false));

    // Email  testing
    //   emailjs.send("service_r3p55yf", "template_7ndhtj9", {
    //   user_name: "khetigrow",
    //   user_email: "contact@khetigrow.in",
    //   message: "Hello, I’m testing.",
    //   to_email: "sharmaabhishek5139@gmail.com", //  New recipient
    // });
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "What are your opening hours?",
      answer: "Mon–Sat, 9:00 AM to 6:00 PM",
    },
    {
      question: "How soon can I expect a reply?",
      answer: "Within 24–48 hours on working days.",
    },
    {
      question: "Do you support agri-partnerships?",
      answer: "Yes, we welcome collaboration offers!",
    },
  ];

  return (
    <div className="bg-green-50 text-green-900 min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Contact <span className="text-green-600">Us</span>
        </h2>

        {sent && (
          <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-md text-center mb-6">
            ✅ Your message has been sent successfully!
          </div>
        )}
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-md text-center mb-6">
            ❌ Something went wrong. Please try again.
          </div>
        )}

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="bg-white shadow-xl rounded-xl p-8 grid gap-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="border border-green-300 rounded-md p-3 w-full focus:ring-2 focus:ring-green-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="border border-green-300 rounded-md p-3 w-full focus:ring-2 focus:ring-green-500"
          />
          <select
            name="reason"
            required
            className="border border-green-300 rounded-md p-3 w-full focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select Reason</option>
            <option>General Inquiry</option>
            <option>Opening Hours</option>
            <option>Business Collaboration</option>
            <option>Support Request</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="border border-green-300 rounded-md p-3 w-full focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-full font-semibold transition-all duration-300 shadow-md ${
              loading
                ? "bg-green-300 cursor-wait"
                : "bg-green-600 text-white hover:bg-green-700 hover:scale-105"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-white shadow-xl rounded-xl p-6 border border-green-200">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Details</h3>

            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-700 hover:text-white transition duration-300">
                <FaMapMarkerAlt size={20} />
              </div>
              <p>Government Engineering College, Vaishali, Bihar – 844115</p>
            </div>

            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-700 hover:text-white transition duration-300">
                <FaPhone size={20} />
              </div>
              <p>+91 99052 52486</p>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-700 hover:text-white transition duration-300">
                <FaEnvelope size={20} />
              </div>
              <p>contact@khetigrow.in</p>
            </div>
          </div>

          <div className="bg-white shadow-xl rounded-xl p-6 border border-green-200 text-center">
            <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
            <div className="flex justify-center gap-6">
              {[
                // {
                //   icon: <FaFacebookF />,
                //   label: "Facebook",
                //   link: "#",
                // },
                // {
                //   icon: <FaTwitter />,
                //   label: "Twitter",
                //   link: "#",
                // },
                {
                  icon: <FaWhatsapp />, 
                  label: "WhatsApp", 
                  link: "https://whatsapp.com/channel/0029VbBBJ0v0wajrG2n91A1C"
                },
                
                {
                  icon: <FaLinkedinIn />,
                  label: "LinkedIn",
                  link: "https://www.linkedin.com/company/kheti-grow/",
                },
                {
                  icon: <FaInstagram />,
                  label: "Instagram",
                  link: "https://www.instagram.com/khetigrow?igsh=MWEwMzl2bjh6bXB3Yw==",
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.link}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full text-green-600 hover:bg-green-700 hover:text-white transition duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-8">
            Frequently Asked <span className="text-green-600">Questions</span>
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-green-200 rounded-lg shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 flex justify-between items-center font-medium focus:outline-none hover:bg-green-50 transition"
                >
                  {faq.question}
                  <span className="text-xl">
                    {openFAQ === index ? "−" : "+"}
                  </span>
                </button>
                {openFAQ === index && (
                  <div className="px-4 pb-4 text-green-700">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
