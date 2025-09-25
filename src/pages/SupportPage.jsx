import React, { useState } from "react";
import { HelpCircle, Mail, BookOpen } from "lucide-react";

const faqs = [
  {
    q: "How do I hire a talent?",
    a: "Search for a skill, view profiles, and click 'Hire' to start a chat.",
  },
  {
    q: "Is my payment secure?",
    a: "Yes, all payments are processed securely through our platform.",
  },
  {
    q: "How do I become a provider?",
    a: "Register an account, complete your profile, and list your services.",
  },
];

const guides = [
  {
    title: "Getting Started",
    link: "#",
  },
  {
    title: "Posting a Project",
    link: "#",
  },
  {
    title: "Tips for Providers",
    link: "#",
  },
];

const SupportPage = () => {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
        <HelpCircle className="mr-2" /> Support / Help Center
      </h2>

      {/* FAQs */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <h3 className="text-lg font-semibold mb-2">Frequently Asked Questions</h3>
        {faqs.map((faq, idx) => (
          <div key={idx}>
            <h4 className="font-semibold text-gray-700">{faq.q}</h4>
            <p className="text-gray-500 text-sm">{faq.a}</p>
          </div>
        ))}
      </div>

      {/* Guides */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2 flex items-center">
          <BookOpen className="mr-2" /> Guides & Resources
        </h3>
        <ul className="list-disc ml-6 space-y-1">
          {guides.map((guide, idx) => (
            <li key={idx}>
              <a href={guide.link} className="text-indigo-600 hover:underline">{guide.title}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact Support */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-2 flex items-center">
          <Mail className="mr-2" /> Contact Support
        </h3>
        <p className="text-gray-600 mb-2">
          Still need help? Reach out to our support team.
        </p>
        {!showContact ? (
          <button
            onClick={() => setShowContact(true)}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Show Contact Form
          </button>
        ) : (
          <form
            className="space-y-3"
            onSubmit={e => {
              e.preventDefault();
              alert("Support request sent!");
              setShowContact(false);
            }}
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
            <textarea
              required
              placeholder="How can we help you?"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
              rows={3}
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SupportPage;