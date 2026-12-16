export function LanguageToggle({ lang, onToggleLang, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-border-strong bg-[#f0f5f2] p-[3px] ${className}`.trim()}
      role="group"
      aria-label={lang === 'bn' ? 'ভাষা পরিবর্তন করুন' : 'Switch language'}
    >
      <button
        type="button"
        className={`cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-bold transition ${
          lang === 'bn'
            ? 'bg-civic-green-800 text-white shadow-sm'
            : 'bg-transparent text-ink-700 hover:text-civic-green-800'
        }`}
        onClick={() => onToggleLang('bn')}
        aria-pressed={lang === 'bn'}
      >
        বাংলা
      </button>
      <button
        type="button"
        className={`cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-bold transition ${
          lang === 'en'
            ? 'bg-civic-red-600 text-white shadow-sm'
            : 'bg-transparent text-ink-700 hover:text-civic-red-600'
        }`}
        onClick={() => onToggleLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  );
}
