import { useState, type FormEvent, type ChangeEvent } from 'react';
import { Download } from 'lucide-react';
import FadeIn from '../components/FadeIn';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:sudheerkumar.carrer@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative z-10 flex scroll-mt-24 flex-col items-center gap-12 bg-[#0C0C0C] px-5 py-24 text-center sm:py-28 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
        >
          Let&apos;s talk
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} y={20}>
        <p
          className="max-w-[480px] font-light text-[#D7E2EA] opacity-70"
          style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.25rem)' }}
        >
          Have a role or a project in mind? Send a note and I&apos;ll get back to you.
        </p>
      </FadeIn>

      <FadeIn delay={0.2} y={20} className="w-full max-w-[520px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              required
              placeholder="Your name"
              value={form.name}
              onChange={handleChange('name')}
              className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-5 py-3.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 outline-none transition-colors focus:border-[#D7E2EA]/60 sm:text-base"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              value={form.email}
              onChange={handleChange('email')}
              className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-5 py-3.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 outline-none transition-colors focus:border-[#D7E2EA]/60 sm:text-base"
            />
          </div>
          <textarea
            required
            rows={4}
            placeholder="Tell me a bit about the role or project"
            value={form.message}
            onChange={handleChange('message')}
            className="w-full resize-none rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-5 py-3.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 outline-none transition-colors focus:border-[#D7E2EA]/60 sm:text-base"
          />

          <button
            type="submit"
            className="mt-1 self-center rounded-full px-10 py-3.5 text-sm font-medium uppercase tracking-widest text-white outline outline-2 -outline-offset-[3px] outline-white transition-opacity duration-200 hover:opacity-80 sm:text-base"
            style={{
              background:
                'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow:
                '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
            }}
          >
            Send Message
          </button>

          {sent && (
            <p className="text-center text-xs uppercase tracking-widest text-[#D7E2EA] opacity-60">
              Opening your email app to send this along — thanks for reaching out!
            </p>
          )}
        </form>
      </FadeIn>

      <FadeIn delay={0.3} y={10}>
        <a
          href="/Sudheer_Kumar_R_Resume.pdf"
          download
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-70 transition-opacity hover:opacity-100 sm:text-sm"
        >
          <Download size={16} />
          Download Resume
        </a>
      </FadeIn>

      <FadeIn delay={0.4} y={10}>
        <p className="text-xs uppercase tracking-widest text-[#D7E2EA] opacity-40">
          &copy; {new Date().getFullYear()} Sudheer Kumar R. All rights reserved.
        </p>
      </FadeIn>
    </section>
  );
}
