import React, { useEffect, useState } from 'react';

const TRACK_OPTIONS = [
  'Applied AI & Intelligence',
  'Web & Digital Infrastructure',
  'Sustainability & Smart Cities',
  'Open Innovation',
];

export default function RegisterModal({ open, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    teamSize: 'Solo (Team of 1)',
    track: TRACK_OPTIONS[0],
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSuccess) onSuccess();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-gutter-md bg-ink-black/85 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-deep-purple border-[3px] border-brutal-black brutal-shadow-gold animate-modal-pop overflow-hidden">
        {/* Top hazard bar */}
        <div className="h-3 hazard-stripe border-b-[3px] border-brutal-black" />

        <div className="p-gutter-lg md:p-gutter-xl">
          <div className="flex items-start justify-between gap-gutter-md mb-gutter-md">
            <div>
              <span className="inline-block font-mono text-mono-sm uppercase bg-neon-purple text-on-neon-purple px-gutter-sm py-gutter-xs border-2 border-brutal-black">
                26–27 MAR 2027 // SAPTHAGIRI NPS UNIV.
              </span>
              <h2
                id="register-modal-title"
                className="font-display text-headline-md md:text-headline-lg uppercase text-off-white mt-gutter-sm leading-none"
              >
                {submitted ? 'PASS RESERVED.' : 'CLAIM YOUR SPOT.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close registration modal"
              className="inline-flex items-center justify-center w-10 h-10 bg-ink-black text-off-white border-[3px] border-brutal-black brutal-shadow-sm hover:bg-electric-gold hover:text-on-electric-gold transition-colors duration-snap"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {submitted ? (
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-electric-gold text-on-electric-gold border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm">
                <div className="flex items-center justify-between border-b-2 border-brutal-black pb-gutter-xs mb-gutter-sm">
                  <span className="font-mono text-mono-sm uppercase">BLR // ARENA PASS</span>
                  <span className="font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-2 py-0.5">
                    #Z2O-01
                  </span>
                </div>
                <p className="font-headline text-title-lg uppercase break-words">{form.name}</p>
                <p className="font-mono text-mono-sm uppercase mt-gutter-xs">{form.track}</p>
                <p className="font-mono text-mono-sm uppercase mt-1 opacity-80">{form.teamSize}</p>
              </div>
              <p className="font-body text-body-md text-muted-lavender">
                Preview confirmation only — connect this form to your backend or Unstop/Devfolio
                registration URL before launch.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-neon-purple text-on-neon-purple font-label text-label-lg uppercase border-[3px] border-brutal-black px-gutter-lg py-gutter-sm brutal-shadow-sm brutal-btn"
              >
                Back to Festival
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block font-mono text-mono-sm uppercase text-electric-gold mb-gutter-xs"
                >
                  Builder Name *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-ink-black text-off-white placeholder:text-muted-lavender/50 font-body text-body-md px-gutter-md py-gutter-sm border-[3px] border-brutal-black focus:outline-none focus:border-electric-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-mono text-mono-sm uppercase text-electric-gold mb-gutter-xs"
                >
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  placeholder="builder@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-ink-black text-off-white placeholder:text-muted-lavender/50 font-body text-body-md px-gutter-md py-gutter-sm border-[3px] border-brutal-black focus:outline-none focus:border-electric-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div>
                  <label
                    htmlFor="reg-team"
                    className="block font-mono text-mono-sm uppercase text-electric-gold mb-gutter-xs"
                  >
                    Squad Status
                  </label>
                  <select
                    id="reg-team"
                    value={form.teamSize}
                    onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                    className="w-full bg-ink-black text-off-white font-body text-body-md px-gutter-sm py-gutter-sm border-[3px] border-brutal-black focus:outline-none focus:border-electric-gold"
                  >
                    <option>Solo (Team of 1)</option>
                    <option>Team of 2</option>
                    <option>Team of 3</option>
                    <option>Team of 4</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-track"
                    className="block font-mono text-mono-sm uppercase text-electric-gold mb-gutter-xs"
                  >
                    Track Interest
                  </label>
                  <select
                    id="reg-track"
                    value={form.track}
                    onChange={(e) => setForm({ ...form, track: e.target.value })}
                    className="w-full bg-ink-black text-off-white font-body text-body-md px-gutter-sm py-gutter-sm border-[3px] border-brutal-black focus:outline-none focus:border-electric-gold"
                  >
                    {TRACK_OPTIONS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-gutter-xs bg-electric-gold text-on-electric-gold font-label text-label-lg uppercase border-[3px] border-brutal-black px-gutter-xl py-gutter-md brutal-shadow-md brutal-btn inline-flex items-center justify-center gap-gutter-sm"
              >
                <span>Lock Provisional Pass</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  bolt
                </span>
              </button>
              <p className="font-mono text-mono-sm text-muted-lavender/80 text-center uppercase">
                ONLINE SHORTLIST → TOP 200 ON CAMPUS • 26–27 MAR 2027
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
