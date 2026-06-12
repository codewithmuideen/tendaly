import React from 'react';

export const Bullet = ({ children }) => (
  <li className="flex items-start gap-3 text-gray-700 leading-relaxed">
    <span className="mt-[7px] h-[6px] w-[6px] rounded-full bg-[#0099ff] flex-shrink-0" />
    <span>{children}</span>
  </li>
);

export const BulletList = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item, i) => <Bullet key={i}>{item}</Bullet>)}
  </ul>
);

export const PolicySection = ({ number, title, children }) => (
  <section className="scroll-mt-24">
    <div className="flex items-start gap-4 mb-5">
      <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#0099ff]/10 border border-[#0099ff]/30 flex items-center justify-center text-[#0099ff] font-bold text-sm">
        {number}
      </span>
      <h2 className="text-lg sm:text-xl font-bold text-[#061422] uppercase tracking-wide pt-1.5">
        {title}
      </h2>
    </div>
    <div className="pl-[52px] space-y-4 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

export const Callout = ({ children, variant = 'info' }) => {
  const map = {
    info:    'bg-[#0099ff]/10 border-[#0099ff]/30 text-[#0b5aad]',
    warning: 'bg-amber-50     border-amber-300     text-amber-900',
    dark:    'bg-[#061422]    border-[#061422]     text-blue-100',
  };
  return (
    <div className={`rounded-xl border p-4 sm:p-5 text-sm leading-relaxed ${map[variant]}`}>
      {children}
    </div>
  );
};

export const SubHeading = ({ children }) => (
  <h3 className="font-bold text-[#0b5aad] text-sm uppercase tracking-wide mt-1">{children}</h3>
);

const PolicyPageLayout = ({ title, intro, effectiveDate, children, contact }) => (
  <div className="min-h-screen bg-gray-50 font-nunito">
    {/* ── HERO ── */}
    <div
      className="relative overflow-hidden pt-28 pb-16 px-6"
      style={{ background: 'linear-gradient(135deg, #0b5aad 0%, #061422 60%)' }}
    >
      {/* decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-[#0099ff]" />
      <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full opacity-10 bg-[#0099ff]" />

      <div className="relative max-w-4xl mx-auto">
        <p className="text-[#0099ff] font-bold uppercase tracking-[0.25em] text-xs mb-4">
          Tendaly
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
          {title}
        </h1>
        <span className="inline-block mt-5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-medium">
          Effective Date: {effectiveDate}
        </span>
      </div>
    </div>

    {/* ── CONTENT ── */}
    <div className="max-w-4xl mx-auto px-6 py-12 sm:py-16">
      <a
        href="/"
        className="inline-flex items-center gap-2 text-[#0099ff] hover:text-[#0b5aad] font-semibold mb-10 text-sm transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span>
        Back to Home
      </a>

      {intro && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm mb-12 text-gray-700 leading-relaxed space-y-3">
          {intro}
        </div>
      )}

      <div className="space-y-12">{children}</div>

      {contact && (
        <div className="mt-16 rounded-2xl overflow-hidden">
          <div className="bg-[#061422] px-6 sm:px-8 py-6">
            <p className="text-[#0099ff] font-bold uppercase tracking-widest text-xs mb-3">
              Contact
            </p>
            <div className="text-blue-200 text-sm leading-relaxed space-y-1">{contact}</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

export default PolicyPageLayout;
