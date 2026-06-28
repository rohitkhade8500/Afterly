import { useState } from "react";
import Logo from "./Logo.jsx";
import LegalModal from "./LegalModal.jsx";

export default function Footer() {
  const [doc, setDoc] = useState(null);
  const linkCls = "block text-slate2 hover:text-ink text-sm py-1 transition-colors text-left";

  return (
    <footer className="bg-sand border-t border-ink/8 pt-14 pb-7">
      <div className="container-x grid md:grid-cols-[1.4fr_2fr] gap-10 pb-8">
        <div>
          <Logo />
          <p className="mt-3 text-slate2 text-sm max-w-xs">
            A gentle, guided companion for everything that comes after losing someone you love.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          <div>
            <h5 className="font-600 text-sm mb-2">Product</h5>
            <a href="#features" className={linkCls}>What's included</a>
            <a href="#how" className={linkCls}>How it works</a>
            <a href="#checklist" className={linkCls}>Try it</a>
            <a href="#pricing" className={linkCls}>Pricing</a>
          </div>
          <div>
            <h5 className="font-600 text-sm mb-2">Company</h5>
            <a href="#about" className={linkCls}>About</a>
            <a href="#mission" className={linkCls}>Mission</a>
            <a href="#contact" className={linkCls}>Contact</a>
          </div>
          <div>
            <h5 className="font-600 text-sm mb-2">Legal</h5>
            <button onClick={() => setDoc("privacy")} className={linkCls}>Privacy Policy</button>
            <button onClick={() => setDoc("terms")} className={linkCls}>Terms &amp; Conditions</button>
            <a href="mailto:customer.support@afterly.in" className={linkCls}>Support</a>
          </div>
        </div>
      </div>
      <div className="container-x flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-ink/8 pt-6 text-sm text-slate2">
        <span>© {new Date().getFullYear()} Afterly. Made with care.</span>
        <span className="flex items-center gap-3">
          <button onClick={() => setDoc("privacy")} className="hover:text-ink">Privacy Policy</button>
          <span aria-hidden="true">·</span>
          <button onClick={() => setDoc("terms")} className="hover:text-ink">Terms &amp; Conditions</button>
        </span>
      </div>

      {doc && <LegalModal doc={doc} onClose={() => setDoc(null)} />}
    </footer>
  );
}
