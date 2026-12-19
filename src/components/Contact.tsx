import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { profile } from '../data/content';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(profile.formspree, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const details = [
    { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { icon: MessageCircle, text: `${profile.phone} (WhatsApp)`, href: profile.whatsapp },
    { icon: MapPin, text: profile.location },
  ];
  const socials = [
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: MessageCircle, label: 'WhatsApp', href: profile.whatsapp },
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-site">
        <h2 className="section-title reveal">Get In Touch</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="reveal">
            <h3 className="text-3xl font-bold">Let's work together!</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              I'm open to full-time roles, freelance projects and new product ideas. Send me a message and I'll get back to you soon.
            </p>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-7 bg-[#25D366] text-black hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgb(37_211_102/.6)]"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <ul className="mt-8 space-y-5">
              {details.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-4 text-white/85">
                  <Icon size={20} className="shrink-0" />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="transition hover:text-white hover:underline"
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:-translate-y-1 hover:bg-white hover:text-black"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="reveal card p-7 sm:p-8">
            {status === 'sent' ? (
              <div className="flex min-h-[22rem] flex-col items-center justify-center text-center" role="status">
                <CheckCircle2 size={48} />
                <h3 className="mt-5 text-2xl font-bold">Message sent!</h3>
                <p className="mt-2 text-white/70">Thank you. I'll reply as soon as I can.</p>
                <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-7 !px-6 !py-2.5 text-sm">
                  Send another message
                </button>
              </div>
            ) : (
              <div className="grid gap-5">
                <label>
                  <span className="sr-only">Your name</span>
                  <input name="name" required autoComplete="name" placeholder="Your Name" className="field" />
                </label>
                <label>
                  <span className="sr-only">Your email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="Your Email" className="field" />
                </label>
                <label>
                  <span className="sr-only">Subject</span>
                  <input name="subject" required placeholder="Subject" className="field" />
                </label>
                <label>
                  <span className="sr-only">Message</span>
                  <textarea name="message" required rows={6} placeholder="Your Message" className="field resize-y" />
                </label>
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                {status === 'error' && (
                  <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200" role="alert">
                    Sorry, the message didn't send. Please try again or email {profile.email}.
                  </p>
                )}
                <button type="submit" disabled={status === 'sending'} className="btn-solid w-full disabled:opacity-60">
                  {status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
