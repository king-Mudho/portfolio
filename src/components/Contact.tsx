import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../data/content';
import Section from './Section';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(profile.formspree, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const channels = [
    { icon: Linkedin, label: 'LinkedIn', value: 'in/danymudho', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: `@${profile.githubUser}`, href: profile.github },
  ];

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Contact"
      title={
        <>
          Let's build <span className="font-serif font-normal italic text-accent">something useful</span>.
        </>
      }
      intro="Full-time roles, contract work or a product you want built: tell me about it and I'll reply within a day or two."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="reveal flex flex-col gap-4">
          <div className="card p-7">
            <p className="eyebrow flex items-center gap-2">
              <Mail size={13} /> Email
            </p>
            <a href={`mailto:${profile.email}`} className="mt-3 block break-all text-2xl font-medium tracking-tight transition hover:text-accent">
              {profile.email}
            </a>
            <button onClick={copyEmail} className="btn-ghost mt-5 !px-4 !py-2 text-xs">
              {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
          {channels.map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="card group flex items-center gap-4 p-5 transition hover:border-ink/25">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink/[.05]">
                <Icon size={18} />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-muted">{label}</span>
                <span className="block font-medium">{value}</span>
              </span>
              <ArrowUpRight size={16} className="text-muted transition group-hover:text-accent" />
            </a>
          ))}
          <div className="card p-5 text-sm text-muted">
            <span className="text-ink">{profile.location}</span> · CAT (UTC+2) · works remotely
          </div>
        </div>

        <form onSubmit={onSubmit} className="reveal card p-7 sm:p-9" noValidate={false}>
          {status === 'sent' ? (
            <div className="flex h-full min-h-[22rem] flex-col items-center justify-center text-center" role="status">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-ink">
                <Check size={24} />
              </span>
              <h3 className="mt-6 text-2xl font-medium">Message sent</h3>
              <p className="mt-2 text-muted">Thanks for getting in touch. I'll reply soon.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6">
                Send another
              </button>
            </div>
          ) : (
            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  Name
                  <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm">
                  Email
                  <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
                </label>
              </div>
              <label className="grid gap-2 text-sm">
                What's it about?
                <select name="subject" className={field} defaultValue="A full-time role">
                  <option>A full-time role</option>
                  <option>A contract or freelance project</option>
                  <option>Building a product with MudhoTech</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                Message
                <textarea name="message" required rows={6} className={`${field} resize-y`} placeholder="Tell me about the project, the timeline and the team." />
              </label>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              {status === 'error' && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300" role="alert">
                  The message didn't go through. Please try again, or email me at {profile.email}.
                </p>
              )}
              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3.5 disabled:opacity-60">
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          )}
        </form>
      </div>
    </Section>
  );
}
