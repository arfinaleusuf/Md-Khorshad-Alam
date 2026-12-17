import { useState } from 'react';

export function FieldInput({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-bold text-ink-900">{label}</span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[42px] w-full rounded-xl border border-border-strong bg-[#fbfdfb] px-3.5 py-2 text-sm text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
      />
    </label>
  );
}

export function FieldTextarea({ label, value, onChange, rows = 3 }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-bold text-ink-900">{label}</span>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border-strong bg-[#fbfdfb] px-3.5 py-2 text-sm text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
      />
    </label>
  );
}

function PanelBox({ title, children, action = null }) {
  return (
    <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-soft pb-3">
        <h3 className="font-display text-lg font-bold text-ink-900">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

export function HeroStatsEditor({ data, onUpdate, isBn }) {
  const updateHeroField = (field, val) => {
    onUpdate((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: val },
    }));
  };

  const updateStat = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      stats: prev.stats.map((item, i) => (i === idx ? { ...item, [field]: val } : item)),
    }));
  };

  const updateTile = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        tiles: prev.hero.tiles.map((t, i) => (i === idx ? { ...t, [field]: val } : t)),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <PanelBox title={isBn ? 'হিরো ও প্রধান পরিচিতি' : 'Hero & Primary Identity'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FieldInput
            label={isBn ? 'ক্যান্ডিডেটের নাম' : 'Candidate Name'}
            value={data.hero.name}
            onChange={(v) => updateHeroField('name', v)}
          />
          <FieldInput
            label={isBn ? 'পদবী ও এলাকা' : 'Designation & Area'}
            value={data.hero.designation}
            onChange={(v) => updateHeroField('designation', v)}
          />
          <FieldInput
            label={isBn ? 'ব্যাজ / স্লোগান' : 'Hero Badge'}
            value={data.hero.badge}
            onChange={(v) => updateHeroField('badge', v)}
          />
          <FieldInput
            label={isBn ? 'নির্বাচনী এলাকার নাম' : 'Constituency Name'}
            value={data.hero.constituencyName}
            onChange={(v) => updateHeroField('constituencyName', v)}
          />
          <FieldInput
            label={isBn ? 'মোবাইল রোল' : 'Mobile Role Label'}
            value={data.hero.mobileRole}
            onChange={(v) => updateHeroField('mobileRole', v)}
          />
          <FieldInput
            label={isBn ? 'মোবাইল দোয়া বার্তা' : 'Mobile Blessing Line'}
            value={data.hero.mobileBlessing}
            onChange={(v) => updateHeroField('mobileBlessing', v)}
          />
          <div className="md:col-span-2">
            <FieldTextarea
              label={isBn ? 'সংক্ষিপ্ত পরিচিতি (Summary)' : 'Hero Summary'}
              value={data.hero.summary}
              onChange={(v) => updateHeroField('summary', v)}
            />
          </div>
        </div>
      </PanelBox>

      <PanelBox title={isBn ? 'ইমপ্যাক্ট পরিসংখ্যান (৪টি কার্ড)' : 'Impact Stats (4 Cards)'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border-soft bg-[#f8faf8] p-4"
            >
              <div className="mb-2 text-xs font-bold text-civic-green-800">
                {isBn ? `কার্ড #${idx + 1}` : `Stat #${idx + 1}`}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label={isBn ? 'সংখ্যা (Value)' : 'Value'}
                  value={stat.value}
                  onChange={(v) => updateStat(idx, 'value', v)}
                />
                <FieldInput
                  label={isBn ? 'শিরোনাম (Label)' : 'Label'}
                  value={stat.label}
                  onChange={(v) => updateStat(idx, 'label', v)}
                />
                <div className="sm:col-span-2">
                  <FieldInput
                    label={isBn ? 'বিবরণ (Note)' : 'Note'}
                    value={stat.note}
                    onChange={(v) => updateStat(idx, 'note', v)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </PanelBox>

      <PanelBox title={isBn ? 'হিরো কুইক-অ্যাকশন টাইলস' : 'Hero Quick-Action Tiles'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.hero.tiles.map((tile, idx) => (
            <div key={tile.id} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FieldInput
                  label={isBn ? 'টাইল মান' : 'Tile Value'}
                  value={tile.value}
                  onChange={(v) => updateTile(idx, 'value', v)}
                />
                <FieldInput
                  label={isBn ? 'লেবেল' : 'Label'}
                  value={tile.label}
                  onChange={(v) => updateTile(idx, 'label', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>
    </div>
  );
}

export function AboutJourneyEditor({ data, onUpdate, isBn }) {
  const updateAbout = (field, val) => {
    onUpdate((prev) => ({ ...prev, about: { ...prev.about, [field]: val } }));
  };

  const updateParagraph = (idx, val) => {
    onUpdate((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        paragraphs: prev.about.paragraphs.map((p, i) => (i === idx ? val : p)),
      },
    }));
  };

  const updatePillar = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        pillars: prev.about.pillars.map((p, i) => (i === idx ? { ...p, [field]: val } : p)),
      },
    }));
  };

  const updateMilestone = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        milestones: prev.journey.milestones.map((m, i) =>
          i === idx ? { ...m, [field]: val } : m
        ),
      },
    }));
  };

  const addMilestone = () => {
    onUpdate((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        milestones: [
          ...prev.journey.milestones,
          {
            year: isBn ? '২০২৬ – বর্তমান' : '2026 – Present',
            title: isBn ? 'নতুন মাইলফলক' : 'New Milestone',
            desc: isBn ? 'বিস্তারিত বিবরণ লিখুন...' : 'Enter milestone description...',
          },
        ],
      },
    }));
  };

  const removeMilestone = (idx) => {
    onUpdate((prev) => ({
      ...prev,
      journey: {
        ...prev.journey,
        milestones: prev.journey.milestones.filter((_, i) => i !== idx),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <PanelBox title={isBn ? 'পরিচিতি ও জীবনী' : 'Biography & Quote'}>
        <div className="grid grid-cols-1 gap-4">
          <FieldInput
            label={isBn ? 'শিরোনাম' : 'Section Title'}
            value={data.about.title}
            onChange={(v) => updateAbout('title', v)}
          />
          <FieldInput
            label={isBn ? 'উপ-শিরোনাম' : 'Subtitle'}
            value={data.about.subtitle}
            onChange={(v) => updateAbout('subtitle', v)}
          />
          {data.about.paragraphs.map((p, idx) => (
            <FieldTextarea
              key={idx}
              label={isBn ? `অনুচ্ছেদ ${idx + 1}` : `Paragraph ${idx + 1}`}
              value={p}
              onChange={(v) => updateParagraph(idx, v)}
            />
          ))}
          <FieldTextarea
            label={isBn ? 'উদ্ধৃতি (Quote)' : 'Featured Quote'}
            value={data.about.quote}
            rows={2}
            onChange={(v) => updateAbout('quote', v)}
          />
          <FieldInput
            label={isBn ? 'উদ্ধৃতিদাতা' : 'Quote Author'}
            value={data.about.quoteAuthor}
            onChange={(v) => updateAbout('quoteAuthor', v)}
          />
        </div>
      </PanelBox>

      <PanelBox title={isBn ? 'নেতৃত্বের ৪টি মূলনীতি' : '4 Core Leadership Pillars'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.about.pillars.map((pillar, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="flex flex-col gap-3">
                <FieldInput
                  label={isBn ? `মূলনীতি ${idx + 1} শিরোনাম` : `Pillar ${idx + 1} Title`}
                  value={pillar.title}
                  onChange={(v) => updatePillar(idx, 'title', v)}
                />
                <FieldTextarea
                  label={isBn ? 'বিবরণ' : 'Description'}
                  value={pillar.desc}
                  rows={2}
                  onChange={(v) => updatePillar(idx, 'desc', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>

      <PanelBox
        title={isBn ? 'রাজনৈতিক ও সামাজিক যাত্রা' : 'Political Journey Timeline'}
        action={
          <button
            type="button"
            onClick={addMilestone}
            className="cursor-pointer rounded-xl bg-civic-green-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-green-900"
          >
            {isBn ? '+ নতুন ধাপ যোগ করুন' : '+ Add Milestone'}
          </button>
        }
      >
        <div className="flex flex-col gap-4">
          {data.journey.milestones.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-civic-green-800">
                  {isBn ? `ধাপ #${idx + 1}` : `Milestone #${idx + 1}`}
                </span>
                {data.journey.milestones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMilestone(idx)}
                    className="cursor-pointer rounded-lg bg-civic-red-50 px-2.5 py-1 text-xs font-bold text-civic-red-600 hover:bg-civic-red-100"
                  >
                    {isBn ? 'মুছুন' : 'Delete'}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <FieldInput
                  label={isBn ? 'সময়কাল' : 'Year Range'}
                  value={item.year}
                  onChange={(v) => updateMilestone(idx, 'year', v)}
                />
                <div className="md:col-span-2">
                  <FieldInput
                    label={isBn ? 'শিরোনাম' : 'Title'}
                    value={item.title}
                    onChange={(v) => updateMilestone(idx, 'title', v)}
                  />
                </div>
                <div className="md:col-span-3">
                  <FieldTextarea
                    label={isBn ? 'বিবরণ' : 'Description'}
                    value={item.desc}
                    rows={2}
                    onChange={(v) => updateMilestone(idx, 'desc', v)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </PanelBox>
    </div>
  );
}

export function VisionEditor({ data, onUpdate, isBn }) {
  const updateHeader = (field, val) => {
    onUpdate((prev) => ({ ...prev, vision: { ...prev.vision, [field]: val } }));
  };

  const updateCard = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      vision: {
        ...prev.vision,
        cards: prev.vision.cards.map((c, i) => (i === idx ? { ...c, [field]: val } : c)),
      },
    }));
  };

  const updatePointsText = (idx, text) => {
    const points = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    updateCard(idx, 'points', points.length ? points : ['']);
  };

  const addVisionCard = () => {
    onUpdate((prev) => ({
      ...prev,
      vision: {
        ...prev.vision,
        cards: [
          ...prev.vision.cards,
          {
            num: String(prev.vision.cards.length + 1).padStart(2, '0'),
            title: isBn ? 'নতুন ইশতেহার দফা' : 'New Manifesto Point',
            points: [isBn ? 'মূল কর্মপরিকল্পনা লিখুন' : 'Add key action item'],
          },
        ],
      },
    }));
  };

  const removeVisionCard = (idx) => {
    onUpdate((prev) => ({
      ...prev,
      vision: {
        ...prev.vision,
        cards: prev.vision.cards.filter((_, i) => i !== idx),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <PanelBox title={isBn ? 'ভিশন ও ইশতেহার শিরোনাম' : 'Vision Header'}>
        <div className="grid grid-cols-1 gap-4">
          <FieldInput
            label={isBn ? 'শিরোনাম' : 'Title'}
            value={data.vision.title}
            onChange={(v) => updateHeader('title', v)}
          />
          <FieldInput
            label={isBn ? 'উপ-শিরোনাম' : 'Subtitle'}
            value={data.vision.subtitle}
            onChange={(v) => updateHeader('subtitle', v)}
          />
        </div>
      </PanelBox>

      <PanelBox
        title={isBn ? 'ইশতেহার দফাসমূহ' : 'Manifesto Cards'}
        action={
          <button
            type="button"
            onClick={addVisionCard}
            className="cursor-pointer rounded-xl bg-civic-green-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-green-900"
          >
            {isBn ? '+ নতুন দফা যোগ করুন' : '+ Add Vision Card'}
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.vision.cards.map((card, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-civic-red-600">{card.num}</span>
                {data.vision.cards.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeVisionCard(idx)}
                    className="cursor-pointer rounded-lg bg-civic-red-50 px-2.5 py-1 text-xs font-bold text-civic-red-600 hover:bg-civic-red-100"
                  >
                    {isBn ? 'মুছুন' : 'Delete'}
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-[90px_1fr] gap-3">
                  <FieldInput
                    label={isBn ? 'নম্বর' : 'No.'}
                    value={card.num}
                    onChange={(v) => updateCard(idx, 'num', v)}
                  />
                  <FieldInput
                    label={isBn ? 'শিরোনাম' : 'Title'}
                    value={card.title}
                    onChange={(v) => updateCard(idx, 'title', v)}
                  />
                </div>
                <FieldTextarea
                  label={isBn ? 'পয়েন্টসমূহ (প্রতি লাইনে ১টি)' : 'Bullet Points (1 per line)'}
                  value={card.points.join('\n')}
                  rows={3}
                  onChange={(v) => updatePointsText(idx, v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>
    </div>
  );
}

export function InitiativesEditor({ data, onUpdate, isBn }) {
  const categoryOptions = data.initiatives.categories.filter((c) => c.id !== 'all');

  const updateItem = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      initiatives: {
        ...prev.initiatives,
        items: prev.initiatives.items.map((item, i) => {
          if (i !== idx) return item;
          if (field === 'category') {
            const matched = categoryOptions.find((c) => c.id === val);
            return {
              ...item,
              category: val,
              categoryLabel: matched ? matched.label : item.categoryLabel,
            };
          }
          return { ...item, [field]: val };
        }),
      },
    }));
  };

  const addInitiative = () => {
    const firstCat = categoryOptions[0] || { id: 'welfare', label: isBn ? 'সমাজকল্যাণ' : 'Welfare' };
    onUpdate((prev) => ({
      ...prev,
      initiatives: {
        ...prev.initiatives,
        items: [
          {
            id: Date.now(),
            category: firstCat.id,
            categoryLabel: firstCat.label,
            status: 'ongoing',
            title: isBn ? 'নতুন উন্নয়ন উদ্যোগ' : 'New Community Initiative',
            desc: isBn ? 'কার্যক্রমের বিবরণ লিখুন...' : 'Describe initiative impact...',
            impact: isBn ? 'উপকৃত: ৫০০+ পরিবার' : 'Reached: 500+ Families',
          },
          ...prev.initiatives.items,
        ],
      },
    }));
  };

  const removeInitiative = (idx) => {
    onUpdate((prev) => ({
      ...prev,
      initiatives: {
        ...prev.initiatives,
        items: prev.initiatives.items.filter((_, i) => i !== idx),
      },
    }));
  };

  return (
    <PanelBox
      title={isBn ? 'উদ্যোগ ও সাফল্যসমূহ' : 'Initiatives & Achievements'}
      action={
        <button
          type="button"
          onClick={addInitiative}
          className="cursor-pointer rounded-xl bg-civic-green-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-green-900"
        >
          {isBn ? '+ নতুন উদ্যোগ যোগ করুন' : '+ Add Initiative'}
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {data.initiatives.items.map((item, idx) => (
          <div key={item.id} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-civic-green-800">#{idx + 1}</span>
              <button
                type="button"
                onClick={() => removeInitiative(idx)}
                className="cursor-pointer rounded-lg bg-civic-red-50 px-2.5 py-1 text-xs font-bold text-civic-red-600 hover:bg-civic-red-100"
              >
                {isBn ? 'মুছুন' : 'Delete'}
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-ink-900">
                    {isBn ? 'বিভাগ' : 'Category'}
                  </span>
                  <select
                    value={item.category}
                    onChange={(e) => updateItem(idx, 'category', e.target.value)}
                    className="min-h-[42px] rounded-xl border border-border-strong bg-white px-3 text-sm font-semibold text-ink-900"
                  >
                    {categoryOptions.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-ink-900">
                    {isBn ? 'অবস্থা' : 'Status'}
                  </span>
                  <select
                    value={item.status}
                    onChange={(e) => updateItem(idx, 'status', e.target.value)}
                    className="min-h-[42px] rounded-xl border border-border-strong bg-white px-3 text-sm font-semibold text-ink-900"
                  >
                    <option value="done">{data.initiatives.statusDone}</option>
                    <option value="ongoing">{data.initiatives.statusOngoing}</option>
                  </select>
                </label>
              </div>

              <FieldInput
                label={isBn ? 'শিরোনাম' : 'Title'}
                value={item.title}
                onChange={(v) => updateItem(idx, 'title', v)}
              />
              <FieldTextarea
                label={isBn ? 'বিবরণ' : 'Description'}
                value={item.desc}
                rows={2}
                onChange={(v) => updateItem(idx, 'desc', v)}
              />
              <FieldInput
                label={isBn ? 'প্রভাব / ফলাফল' : 'Impact Metric'}
                value={item.impact}
                onChange={(v) => updateItem(idx, 'impact', v)}
              />
            </div>
          </div>
        ))}
      </div>
    </PanelBox>
  );
}

export function EventsVoicesEditor({ data, onUpdate, isBn }) {
  const updateEvent = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        cards: prev.events.cards.map((ev, i) => (i === idx ? { ...ev, [field]: val } : ev)),
      },
    }));
  };

  const addEvent = () => {
    onUpdate((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        cards: [
          {
            date: isBn ? '১৫ জানুয়ারি, ২০২৭' : 'January 15, 2027',
            type: isBn ? 'গণসংযোগ' : 'Town Hall',
            title: isBn ? 'নতুন কর্মসূচি' : 'New Community Event',
            desc: isBn ? 'কর্মসূচির বিস্তারিত লিখুন...' : 'Event details...',
            location: isBn ? 'ইউনিয়ন পরিষদ প্রাঙ্গণ' : 'Union Complex Ground',
          },
          ...prev.events.cards,
        ],
      },
    }));
  };

  const removeEvent = (idx) => {
    onUpdate((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        cards: prev.events.cards.filter((_, i) => i !== idx),
      },
    }));
  };

  const updateVoice = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        voices: prev.events.voices.map((v, i) => (i === idx ? { ...v, [field]: val } : v)),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <PanelBox
        title={isBn ? 'সাম্প্রতিক কার্যক্রম ও সংবাদ' : 'Events & News'}
        action={
          <button
            type="button"
            onClick={addEvent}
            className="cursor-pointer rounded-xl bg-civic-green-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-green-900"
          >
            {isBn ? '+ নতুন কার্যক্রম যোগ করুন' : '+ Add Event'}
          </button>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.events.cards.map((ev, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-civic-green-800">#{idx + 1}</span>
                {data.events.cards.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEvent(idx)}
                    className="cursor-pointer rounded-lg bg-civic-red-50 px-2.5 py-1 text-xs font-bold text-civic-red-600 hover:bg-civic-red-100"
                  >
                    {isBn ? 'মুছুন' : 'Delete'}
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <FieldInput
                    label={isBn ? 'তারিখ' : 'Date'}
                    value={ev.date}
                    onChange={(v) => updateEvent(idx, 'date', v)}
                  />
                  <FieldInput
                    label={isBn ? 'ধরন' : 'Type'}
                    value={ev.type}
                    onChange={(v) => updateEvent(idx, 'type', v)}
                  />
                </div>
                <FieldInput
                  label={isBn ? 'শিরোনাম' : 'Title'}
                  value={ev.title}
                  onChange={(v) => updateEvent(idx, 'title', v)}
                />
                <FieldTextarea
                  label={isBn ? 'বিবরণ' : 'Description'}
                  value={ev.desc}
                  rows={2}
                  onChange={(v) => updateEvent(idx, 'desc', v)}
                />
                <FieldInput
                  label={isBn ? 'স্থান ও সময়' : 'Location & Time'}
                  value={ev.location}
                  onChange={(v) => updateEvent(idx, 'location', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>

      <PanelBox title={isBn ? 'জনতার মতামত (Testimonials)' : 'Public Voices'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.events.voices.map((voice, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-4">
              <div className="flex flex-col gap-3">
                <FieldTextarea
                  label={isBn ? 'মন্তব্য' : 'Quote'}
                  value={voice.quote}
                  rows={2}
                  onChange={(v) => updateVoice(idx, 'quote', v)}
                />
                <FieldInput
                  label={isBn ? 'ব্যক্তির নাম' : 'Person Name'}
                  value={voice.person}
                  onChange={(v) => updateVoice(idx, 'person', v)}
                />
                <FieldInput
                  label={isBn ? 'পরিচয়' : 'Role'}
                  value={voice.role}
                  onChange={(v) => updateVoice(idx, 'role', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>
    </div>
  );
}

export function SettingsContactEditor({ data, onUpdate, isBn }) {
  const updateNav = (field, val) => {
    onUpdate((prev) => ({ ...prev, nav: { ...prev.nav, [field]: val } }));
  };

  const updateContactInfo = (field, val) => {
    onUpdate((prev) => ({
      ...prev,
      contact: { ...prev.contact, info: { ...prev.contact.info, [field]: val } },
    }));
  };

  const updateSocial = (idx, field, val) => {
    onUpdate((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        socials: prev.contact.socials.map((s, i) => (i === idx ? { ...s, [field]: val } : s)),
      },
    }));
  };

  const updateSupportCard = (field, val) => {
    onUpdate((prev) => ({
      ...prev,
      supportCard: { ...prev.supportCard, [field]: val },
    }));
  };

  const updateFooter = (field, val) => {
    onUpdate((prev) => ({ ...prev, footer: { ...prev.footer, [field]: val } }));
  };

  return (
    <div className="flex flex-col gap-6">
      <PanelBox title={isBn ? 'যোগাযোগ ও কার্যালয় তথ্য' : 'Contact & Office Info'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FieldInput
            label={isBn ? 'প্রধান কার্যালয়' : 'Main Office'}
            value={data.contact.info.officeVal}
            onChange={(v) => updateContactInfo('officeVal', v)}
          />
          <FieldInput
            label={isBn ? 'ফোন / হটলাইন' : 'Phone / Hotline'}
            value={data.contact.info.phoneVal}
            onChange={(v) => updateContactInfo('phoneVal', v)}
          />
          <FieldInput
            label={isBn ? 'ইমেইল' : 'Email'}
            value={data.contact.info.emailVal}
            onChange={(v) => updateContactInfo('emailVal', v)}
          />
          <FieldInput
            label={isBn ? 'সাক্ষাৎ সময়' : 'Visiting Hours'}
            value={data.contact.info.hoursVal}
            onChange={(v) => updateContactInfo('hoursVal', v)}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {data.contact.socials.map((soc, idx) => (
            <div key={idx} className="rounded-xl border border-border-soft bg-[#f8faf8] p-3">
              <div className="flex flex-col gap-2.5">
                <FieldInput
                  label={isBn ? `সোশ্যাল #${idx + 1} নাম` : `Social #${idx + 1} Label`}
                  value={soc.label}
                  onChange={(v) => updateSocial(idx, 'label', v)}
                />
                <FieldInput
                  label="URL"
                  value={soc.href}
                  onChange={(v) => updateSocial(idx, 'href', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </PanelBox>

      <PanelBox title={isBn ? 'সমর্থন কার্ড ও নেভবার/ফুটার' : 'Support Card, Navbar & Footer'}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FieldInput
            label={isBn ? 'নেভবার নাম' : 'Navbar Brand Name'}
            value={data.nav.name}
            onChange={(v) => updateNav('name', v)}
          />
          <FieldInput
            label={isBn ? 'নেভবার পদবী' : 'Navbar Subtitle'}
            value={data.nav.role}
            onChange={(v) => updateNav('role', v)}
          />
          <FieldInput
            label={isBn ? 'সমর্থন কার্ড স্লোগান' : 'Support Card Quote'}
            value={data.supportCard.posterQuote}
            onChange={(v) => updateSupportCard('posterQuote', v)}
          />
          <FieldInput
            label={isBn ? 'প্রোফাইল ফ্রেম রিবন' : 'Profile Frame Ribbon'}
            value={data.supportCard.frameRibbon}
            onChange={(v) => updateSupportCard('frameRibbon', v)}
          />
          <FieldTextarea
            label={isBn ? 'ওয়ার্ড তালিকা (প্রতি লাইনে ১টি)' : 'Wards List (1 per line)'}
            value={data.supportCard.wards.join('\n')}
            rows={4}
            onChange={(v) => {
              const wards = v
                .split('\n')
                .map((w) => w.trim())
                .filter(Boolean);
              if (wards.length) updateSupportCard('wards', wards);
            }}
          />
          <div className="flex flex-col gap-3">
            <FieldTextarea
              label={isBn ? 'ফুটার বিবরণ' : 'Footer Description'}
              value={data.footer.desc}
              rows={2}
              onChange={(v) => updateFooter('desc', v)}
            />
            <FieldInput
              label={isBn ? 'কপিরাইট' : 'Copyright'}
              value={data.footer.copyright}
              onChange={(v) => updateFooter('copyright', v)}
            />
          </div>
        </div>
      </PanelBox>
    </div>
  );
}

function extractYouTubeVideoId(input) {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
    const pathMatch = parsed.pathname.match(/(?:\/shorts\/|\/embed\/|\/live\/|^\/)([a-zA-Z0-9_-]{11})/);
    if (pathMatch) return pathMatch[1];
  } catch {
    return null;
  }
  return null;
}

export function VideosEditor({ data, onUpdate, onImportChannel, isBn, editLang }) {
  const [channelInput, setChannelInput] = useState(data.videos?.channelUrl || '');
  const [syncBoth, setSyncBoth] = useState(true);
  const [importing, setImporting] = useState(false);
  const [importNotice, setImportNotice] = useState({ type: '', text: '' });

  const [singleUrl, setSingleUrl] = useState('');
  const [singleTitle, setSingleTitle] = useState('');

  const videos = data.videos || { items: [] };

  const handleImportChannel = async (event) => {
    event.preventDefault();
    if (!channelInput.trim()) return;
    setImporting(true);
    setImportNotice({ type: '', text: '' });

    const res = await onImportChannel({
      channel: channelInput.trim(),
      syncBothLanguages: syncBoth,
      activeLang: editLang,
    });

    setImporting(false);
    if (res.ok) {
      setImportNotice({
        type: 'success',
        text: isBn
          ? `${res.channelTitle ? `${res.channelTitle} থেকে ` : ''}${res.count}টি ভিডিও সফলভাবে ইমপোর্ট হয়েছে!`
          : `Imported ${res.count} videos${res.channelTitle ? ` from ${res.channelTitle}` : ''}!`,
      });
    } else {
      setImportNotice({ type: 'error', text: res.error });
    }
  };

  const handleAddSingleVideo = (event) => {
    event.preventDefault();
    const videoId = extractYouTubeVideoId(singleUrl);
    if (!videoId) {
      setImportNotice({
        type: 'error',
        text: isBn ? 'সঠিক ইউটিউব ভিডিও লিংক দিন।' : 'Please enter a valid YouTube video URL.',
      });
      return;
    }

    const newItem = {
      id: videoId,
      videoId,
      title: singleTitle.trim() || (isBn ? 'নতুন ভিডিও' : 'Campaign Video'),
      publishedAt: new Date().toISOString(),
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    };

    onUpdate((prev) => ({
      ...prev,
      videos: {
        ...prev.videos,
        items: [newItem, ...(prev.videos?.items || []).filter((v) => v.videoId !== videoId)],
      },
    }));

    setSingleUrl('');
    setSingleTitle('');
    setImportNotice({
      type: 'success',
      text: isBn ? 'ভিডিও যুক্ত হয়েছে!' : 'Video added!',
    });
  };

  const updateVideoTitle = (videoId, title) => {
    onUpdate((prev) => ({
      ...prev,
      videos: {
        ...prev.videos,
        items: (prev.videos?.items || []).map((v) =>
          v.videoId === videoId ? { ...v, title } : v
        ),
      },
    }));
  };

  const removeVideo = (videoId) => {
    onUpdate((prev) => ({
      ...prev,
      videos: {
        ...prev.videos,
        items: (prev.videos?.items || []).filter((v) => v.videoId !== videoId),
      },
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Import from YouTube Channel */}
      <PanelBox title={isBn ? 'ইউটিউব চ্যানেল থেকে ভিডিও ইমপোর্ট করুন' : 'Import from YouTube Channel'}>
        <form onSubmit={handleImportChannel} className="flex flex-col gap-4">
          <FieldInput
            label={
              isBn
                ? 'ইউটিউব চ্যানেল লিংক, @হ্যান্ডেল অথবা চ্যানেল আইডি (UC...)'
                : 'YouTube Channel URL, @handle, or Channel ID (UC...)'
            }
            value={channelInput}
            onChange={setChannelInput}
            placeholder="https://www.youtube.com/@yourchannel"
          />

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink-700">
            <input
              type="checkbox"
              checked={syncBoth}
              onChange={(e) => setSyncBoth(e.target.checked)}
              className="h-4 w-4 accent-civic-green-800"
            />
            <span>
              {isBn
                ? 'বাংলা ও ইংরেজি উভয় ভাষাতেই ভিডিওগুলো যুক্ত করুন'
                : 'Sync imported videos to both Bangla and English'}
            </span>
          </label>

          {importNotice.text && (
            <div
              role="status"
              className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                importNotice.type === 'error'
                  ? 'border-civic-red-600/30 bg-civic-red-50 text-civic-red-700'
                  : 'border-civic-green-700/35 bg-civic-green-50 text-civic-green-900'
              }`}
            >
              {importNotice.text}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={importing}
              className="btn-shimmer min-h-[44px] cursor-pointer rounded-xl bg-civic-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-civic-red-700 disabled:opacity-65"
            >
              {importing
                ? isBn
                  ? 'চ্যানেল থেকে ভিডিও আনা হচ্ছে...'
                  : 'Importing from YouTube...'
                : isBn
                  ? 'চ্যানেল থেকে ভিডিও ইমপোর্ট করুন'
                  : 'Import Videos from Channel'}
            </button>
          </div>
        </form>
      </PanelBox>

      {/* Add Single Video Manually */}
      <PanelBox title={isBn ? 'একটি নির্দিষ্ট ইউটিউব ভিডিও যোগ করুন' : 'Add Single YouTube Video'}>
        <form onSubmit={handleAddSingleVideo} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FieldInput
            label={isBn ? 'ইউটিউব ভিডিও লিংক' : 'YouTube Video URL'}
            value={singleUrl}
            onChange={setSingleUrl}
            placeholder="https://www.youtube.com/watch?v=..."
          />
          <FieldInput
            label={isBn ? 'ভিডিওর শিরোনাম' : 'Video Title'}
            value={singleTitle}
            onChange={setSingleTitle}
            placeholder={isBn ? 'ভিডিও শিরোনাম লিখুন' : 'Enter video title'}
          />
          <div className="md:col-span-2">
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-civic-green-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-civic-green-900"
            >
              {isBn ? '+ ভিডিও যুক্ত করুন' : '+ Add Video'}
            </button>
          </div>
        </form>
      </PanelBox>

      {/* Imported Videos List */}
      <PanelBox
        title={
          isBn
            ? `ইমপোর্টকৃত ভিডিও (${videos.items?.length || 0})`
            : `Imported Videos (${videos.items?.length || 0})`
        }
      >
        {(videos.items || []).length === 0 ? (
          <p className="py-4 text-center text-sm text-ink-500">
            {isBn ? 'কোনো ভিডিও যুক্ত করা হয়নি।' : 'No videos added yet.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {videos.items.map((vid) => (
              <div
                key={vid.videoId}
                className="flex flex-col gap-3 rounded-xl border border-border-soft bg-[#f8faf8] p-3.5"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={vid.thumbnail || `https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`}
                    alt={vid.title}
                    className="h-18 w-28 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <FieldInput
                      label={isBn ? 'শিরোনাম' : 'Title'}
                      value={vid.title}
                      onChange={(v) => updateVideoTitle(vid.videoId, v)}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-civic-green-800 hover:underline"
                  >
                    YouTube ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => removeVideo(vid.videoId)}
                    className="cursor-pointer rounded-lg bg-civic-red-50 px-2.5 py-1 font-bold text-civic-red-600 hover:bg-civic-red-100"
                  >
                    {isBn ? 'মুছুন' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </PanelBox>
    </div>
  );
}
