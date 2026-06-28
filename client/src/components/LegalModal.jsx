import { useEffect } from "react";

const PRIVACY = {
  title: "Privacy Policy",
  updated: "Last updated: June 2026",
  intro:
    'Afterly ("we," "our," or "us") is committed to protecting your privacy, especially at such a sensitive time. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website and use our services.',
  sections: [
    ["Information We Collect", "We collect information you voluntarily provide, including your name, email address, and any details you choose to share about your situation to generate your checklist, plus messages sent through our contact form. When you join our waitlist, we store your email address to notify you about early access and launch information."],
    ["How We Use Your Information", "We use your information to build your personalized checklist, prepare relevant letters and forms, communicate with you, send updates you've asked for, respond to inquiries, and improve our service. We do not sell your personal information to anyone."],
    ["Sensitive & Estate Information", "Details about a deceased person and their accounts are used solely to help you complete the administrative steps you choose. We minimize what we collect, and you can delete this information at any time."],
    ["Data Security", "We use industry-standard security measures, including encryption in transit (TLS 1.3) and at rest, and strict access controls. However, no method of electronic transmission is 100% secure, and we cannot guarantee absolute security."],
    ["Your Rights", "You may request access to, correction of, or deletion of your personal data at any time by contacting us at founder@afterly.in. We will respond within 30 days."],
    ["Contact Us", "If you have questions about this Privacy Policy, please contact us at founder@afterly.in."],
  ],
};

const TERMS = {
  title: "Terms & Conditions",
  updated: "Last updated: June 2026",
  intro:
    "Welcome to Afterly. By accessing or using our website and services, you agree to be bound by these Terms and Conditions. Please read them carefully.",
  sections: [
    ["Acceptance of Terms", "By using Afterly, you agree to these Terms. If you do not agree, please do not use our services. We may update these Terms from time to time, and continued use constitutes acceptance of those changes."],
    ["What Afterly Is", "Afterly is an administrative guidance and document-preparation service. It helps you organize and complete the tasks that follow a death. Afterly is not a law firm and does not provide legal, financial, or tax advice."],
    ["Your Responsibilities", "You are responsible for the accuracy of the information you provide and for reviewing any letters, forms, or steps before acting on them. You agree to use the service only for lawful, legitimate purposes related to your own situation."],
    ["No Professional Advice", "Our guidance is informational. For legal matters such as contested wills or complex estates, please consult a qualified solicitor or advisor. We can help you understand when professional help is appropriate."],
    ["Limitation of Liability", 'Afterly is provided "as is" without warranties of any kind. While we strive for accuracy and completeness, we do not guarantee that every required step for your specific situation will be identified. You remain responsible for your own affairs.'],
    ["Subscriptions & Payments", "Paid plans are billed as described at checkout. You may cancel at any time; there are no refunds for partially used periods unless required by law."],
    ["Contact Us", "If you have any questions about these Terms, please contact us at founder@afterly.in."],
  ],
};

const DOCS = { privacy: PRIVACY, terms: TERMS };

export default function LegalModal({ doc, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const content = DOCS[doc];
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4 bg-ink/50 backdrop-blur-sm animate-fade" role="dialog" aria-modal="true" aria-label={content.title} onClick={onClose}>
      <div className="bg-cream rounded-2xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-soft animate-rise" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/8">
          <h2 className="text-xl font-600">{content.title}</h2>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-lg border border-ink/10 grid place-items-center text-xl hover:border-sage">×</button>
        </div>
        <div className="px-6 py-5 overflow-y-auto">
          <p className="text-slate2 text-sm italic mb-5">{content.updated}</p>
          <p className="text-ink mb-6">{content.intro}</p>
          {content.sections.map(([h, t], i) => (
            <section key={h} className="mb-5">
              <h3 className="text-sage-dark font-600 mb-1">{i + 1}. {h}</h3>
              <p className="text-slate2 text-[0.93rem] leading-relaxed">{t}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
