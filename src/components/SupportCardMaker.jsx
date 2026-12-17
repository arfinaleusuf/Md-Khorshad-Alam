import { useRef, useState } from 'react';
import candidatePortrait from '../assets/candidate-portrait.jpg';
import { renderSupportCardToBlob } from '../utils/renderSupportCardCanvas';
import {
  CameraIcon,
  CopyIcon,
  DownloadIcon,
  ShareIcon,
  ShieldCheckIcon,
} from './Icons';
import { Reveal } from './Motion';

export function SupportCardMaker({ cardData, showHeader = true }) {
  const fileInputRef = useRef(null);
  const [template, setTemplate] = useState('poster');
  const [photoSrc, setPhotoSrc] = useState('');
  const [photoZoom, setPhotoZoom] = useState(1);
  const [supporterName, setSupporterName] = useState('');
  const [supporterRole, setSupporterRole] = useState('');
  const [wardIndex, setWardIndex] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [shareNotice, setShareNotice] = useState('');

  const selectedWard = cardData.wards[wardIndex] || cardData.wards[0];
  const displayName = supporterName.trim() || cardData.defaultSupporterName;
  const displayRole = supporterRole.trim();

  const buildCaption = () => {
    const rolePart = displayRole ? ` (${displayRole})` : '';
    return cardData.captionTemplate
      .replace('{name}', displayName)
      .replace('{rolePart}', rolePart)
      .replace('{ward}', selectedWard);
  };

  const handleFileSelection = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSrc(reader.result);
        setPhotoZoom(1);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];
    handleFileSelection(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    handleFileSelection(file);
  };

  const handleClearPhoto = () => {
    setPhotoSrc('');
    setPhotoZoom(1);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const generatePngBlob = () =>
    renderSupportCardToBlob({
      template,
      cardData,
      supporterName,
      supporterRole,
      supporterWard: selectedWard,
      photoSrc,
      photoZoom,
    });

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const blob = await generatePngBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `khorshad-alam-${template}-card.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(buildCaption());
      setCaptionCopied(true);
      setTimeout(() => setCaptionCopied(false), 2600);
    } catch {
      setShareNotice(cardData.shareFallbackNotice);
      setTimeout(() => setShareNotice(''), 3000);
    }
  };

  const handleShare = async () => {
    const caption = buildCaption();
    try {
      if (navigator.share) {
        const blob = await generatePngBlob();
        const file = blob
          ? new File([blob], `khorshad-alam-${template}-card.png`, { type: 'image/png' })
          : null;

        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `${cardData.candidateFirstName} ${cardData.candidateLastName}`,
            text: caption,
            files: [file],
          });
          return;
        }

        await navigator.share({
          title: `${cardData.candidateFirstName} ${cardData.candidateLastName}`,
          text: caption,
          url: window.location.href,
        });
        return;
      }

      await navigator.clipboard.writeText(`${caption}\n${window.location.href}`);
      setShareNotice(cardData.shareFallbackNotice);
      setTimeout(() => setShareNotice(''), 3200);
    } catch {
      // User dismissed share sheet or clipboard unavailable; no error banner needed.
    }
  };

  return (
    <section
      id="support-card"
      className="border-y border-border-soft bg-gradient-to-b from-[#f2f6f4] to-[#f8faf8] py-16 sm:py-21"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-5">
        {showHeader && (
          <Reveal className="mx-auto mb-10 max-w-[740px] text-center sm:mb-12">
            <span className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-civic-red-600/20 bg-civic-red-50 px-3.5 py-1 text-[13px] font-bold tracking-wide text-civic-red-600">
              <span className="inline-block h-2 w-2 rounded-full bg-civic-red-500" aria-hidden="true" />
              <span>{cardData.eyebrow}</span>
            </span>
            <h2 className="mb-3 font-display text-[1.95rem] leading-[1.24] font-bold text-ink-900 sm:text-[2.6rem]">
              {cardData.titleStart}{' '}
              <span className="text-civic-red-600">{cardData.titleHighlight}</span>{' '}
              {cardData.titleEnd}
            </h2>
            <p className="text-[15.5px] text-ink-500 sm:text-[1.02rem]">{cardData.subtitle}</p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Controls Card */}
          <Reveal direction="left">
          <div className="relative overflow-hidden rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_14px_38px_rgba(4,78,59,0.08)] sm:p-7">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-civic-green-800 via-civic-red-600 to-civic-green-800" />

            {/* Step 1: Choose Design */}
            <div className="mb-6 pt-1">
              <h3 className="mb-3 text-sm font-bold text-ink-900">{cardData.step1Title}</h3>
              <div className="grid grid-cols-2 gap-3.5">
                {cardData.templates.map((item) => {
                  const isActive = template === item.id;
                  const isPoster = item.id === 'poster';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTemplate(item.id)}
                      className={`group cursor-pointer rounded-2xl border-2 p-3 text-left transition ${
                        isActive
                          ? 'border-civic-green-800 bg-civic-green-50/75 shadow-[0_8px_20px_rgba(0,106,78,0.12)]'
                          : 'border-border-soft bg-[#fbfdfb] hover:border-border-strong hover:bg-white'
                      }`}
                    >
                      {/* Miniature Wireframe Visual Thumbnail */}
                      <div
                        className="relative mb-2.5 flex h-18 w-full items-center justify-center overflow-hidden rounded-xl p-2"
                        style={{
                          background: isPoster
                            ? 'linear-gradient(135deg, #02241b 0%, #044e3b 60%, #7f1120 100%)'
                            : 'linear-gradient(135deg, #02241b 0%, #006a4e 52%, #b21725 100%)',
                        }}
                      >
                        {isPoster ? (
                          <div className="flex h-full w-full flex-col justify-between">
                            <div className="flex items-center justify-between gap-1">
                              <span className="h-1.5 w-8 rounded-full bg-civic-red-500" />
                              <span className="h-4 w-4 rounded-full border border-white/80 bg-civic-red-600/80" />
                            </div>
                            <div className="flex items-center gap-1.5 rounded-md bg-white/95 p-1">
                              <span className="h-4 w-4 shrink-0 rounded-full border border-civic-red-600 bg-civic-green-100" />
                              <span className="h-1.5 flex-1 rounded-full bg-civic-green-800/75" />
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <span className="h-7 w-7 rounded-full border-2 border-civic-red-500 bg-white/90 ring-2 ring-white/50" />
                            <span className="h-2 w-12 rounded-full bg-white/95" />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-bold text-ink-900">{item.title}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-civic-green-800" />
                        )}
                      </div>
                      <div className="text-[11.5px] font-medium text-ink-500">{item.subtitle}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Upload Photo */}
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-bold text-ink-900">{cardData.step2Title}</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                className="sr-only"
                id="supporter-photo-input"
              />
              <label
                htmlFor="supporter-photo-input"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 border-dashed border-civic-green-700/45 bg-gradient-to-r from-civic-green-50 to-white px-4 py-4 transition hover:border-civic-green-800 hover:from-civic-green-100/60"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-civic-green-800 to-civic-green-950 text-white shadow-sm">
                  <CameraIcon size={21} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-ink-900">
                    {photoSrc ? cardData.changePhotoLabel : cardData.uploadLabel}
                  </span>
                  <span className="text-xs text-ink-500">{cardData.uploadHint}</span>
                </span>
              </label>

              {photoSrc && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-soft bg-[#f8faf8] px-3.5 py-2.5">
                  <label
                    htmlFor="photo-zoom-slider"
                    className="flex flex-1 items-center gap-3 text-xs font-bold text-ink-700"
                  >
                    <span className="shrink-0">{cardData.zoomLabel}</span>
                    <input
                      id="photo-zoom-slider"
                      type="range"
                      min="1"
                      max="1.8"
                      step="0.05"
                      value={photoZoom}
                      onChange={(e) => setPhotoZoom(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-civic-green-800"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleClearPhoto}
                    className="cursor-pointer rounded-lg border border-civic-red-600/25 bg-civic-red-50 px-2.5 py-1 text-xs font-bold text-civic-red-600 transition hover:bg-civic-red-100"
                  >
                    {cardData.removePhotoLabel}
                  </button>
                </div>
              )}
            </div>

            {/* Step 3: Supporter Info */}
            <div className="mb-5">
              <h3 className="mb-3 text-sm font-bold text-ink-900">{cardData.step3Title}</h3>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="card-supporter-name" className="text-xs font-bold text-ink-700">
                    {cardData.nameLabel}
                  </label>
                  <input
                    id="card-supporter-name"
                    type="text"
                    maxLength={40}
                    value={supporterName}
                    onChange={(e) => setSupporterName(e.target.value)}
                    placeholder={cardData.namePlaceholder}
                    className="min-h-[44px] w-full rounded-xl border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="card-supporter-role" className="text-xs font-bold text-ink-700">
                    {cardData.roleLabel}
                  </label>
                  <input
                    id="card-supporter-role"
                    type="text"
                    maxLength={32}
                    value={supporterRole}
                    onChange={(e) => setSupporterRole(e.target.value)}
                    placeholder={cardData.rolePlaceholder}
                    className="min-h-[44px] w-full rounded-xl border-[1.5px] border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="card-supporter-ward" className="text-xs font-bold text-ink-700">
                    {cardData.wardLabel}
                  </label>
                  <select
                    id="card-supporter-ward"
                    value={wardIndex}
                    onChange={(e) => setWardIndex(Number(e.target.value))}
                    className="min-h-[44px] w-full rounded-xl border-[1.5px] border-border-strong bg-[#fbfdfb] px-3 py-2.5 text-sm font-semibold text-ink-900 transition focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                  >
                    {cardData.wards.map((ward, idx) => (
                      <option key={ward} value={idx}>
                        {ward}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-civic-green-800/15 bg-civic-green-50 px-3.5 py-2.5 text-xs font-semibold text-civic-green-900">
              <span className="shrink-0 text-civic-green-800">
                <ShieldCheckIcon size={17} />
              </span>
              <span>{cardData.privacyNote}</span>
            </div>
          </div>
          </Reveal>

          {/* Right Live Preview & Action Panel */}
          <Reveal direction="right" delay={100}>
          <div className="rounded-[26px] border border-white/10 bg-gradient-to-b from-civic-green-950 to-[#011c15] p-3.5 shadow-[0_24px_55px_rgba(2,44,34,0.28)] sm:p-5">
            <div className="mb-3 flex items-center justify-between px-1 text-[11px] font-bold text-[#a9e3cb]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>LIVE PREVIEW</span>
              </span>
              <span className="font-num rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] tracking-wider text-white/90">
                1080 × 1080 HD
              </span>
            </div>

            {/* 1:1 Live Preview Canvas */}
            <div
              key={template}
              className="animate-page-enter relative aspect-square w-full overflow-hidden rounded-2xl border border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.35)]"
            >
              {template === 'frame' ? (
                /* Studio Template 2: Profile Frame */
                <div
                  className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden p-3.5 sm:p-6"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.16) 0%, rgba(244,42,65,0.12) 45%, transparent 70%), linear-gradient(135deg, #02241b 0%, #044e3b 55%, #7f1120 100%)',
                  }}
                >
                  {/* Concentric civic rings */}
                  <div className="pointer-events-none absolute top-[43%] left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute top-[43%] left-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

                  <div className="z-10 rounded-full border border-white/35 bg-gradient-to-r from-civic-red-700 to-civic-red-500 px-4 py-1 text-center text-[10.5px] font-bold text-white shadow-lg sm:px-6 sm:py-1.5 sm:text-sm">
                    {cardData.frameRibbon}
                  </div>

                  {/* Supporter Photo with Dual Red-Green Ring + Docked Candidate Badge */}
                  <div className="relative my-auto flex h-[51%] w-[51%] items-center justify-center rounded-full border-[5px] border-civic-green-800 p-1 shadow-[0_16px_38px_rgba(0,0,0,0.42)] ring-4 ring-civic-red-500 sm:border-[6px]">
                    <div className="h-full w-full overflow-hidden rounded-full border-2 border-white bg-civic-green-100">
                      {photoSrc ? (
                        <img
                          src={photoSrc}
                          alt={displayName}
                          className="h-full w-full object-cover transition-transform"
                          style={{ transform: `scale(${photoZoom})` }}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-civic-green-900">
                          <CameraIcon size={26} />
                          <span className="mt-1 text-[10.5px] font-bold sm:text-xs">
                            {cardData.defaultPhotoText}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Docked candidate emblem */}
                    <div className="absolute -top-2 -right-4 h-16 w-16 overflow-hidden rounded-full border-[3px] border-white bg-[#053322] shadow-lg sm:h-22 sm:w-22 sm:border-4">
                      <img
                        src={candidatePortrait}
                        alt={cardData.candidateFirstName}
                        className="h-full w-full scale-[1.04] object-cover"
                      />
                    </div>
                  </div>

                  <div className="relative z-10 w-[88%] overflow-hidden rounded-2xl bg-white px-4 pt-3 pb-2.5 text-center shadow-[0_14px_30px_rgba(0,0,0,0.28)] sm:pt-3.5 sm:pb-3">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-civic-green-800 via-civic-red-600 to-civic-green-800" />
                    <span className="inline-block rounded-full bg-civic-red-50 px-2.5 py-0.5 text-[9.5px] font-bold tracking-wide text-civic-red-600 sm:text-[11px]">
                      {cardData.supporterTag}
                    </span>
                    <div className="mt-0.5 truncate font-display text-lg font-bold text-civic-green-900 sm:text-2xl">
                      {displayName}
                    </div>
                    <div className="mt-1 inline-block max-w-full truncate rounded-full bg-civic-green-800 px-3 py-0.5 text-[10px] font-bold text-white sm:text-xs">
                      {displayRole ? `${displayRole} • ${selectedWard}` : selectedWard}
                    </div>
                  </div>
                </div>
              ) : (
                /* Studio Template 1: Support Poster */
                <div
                  className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3 sm:p-5"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 24%, rgba(16, 185, 129, 0.24) 0%, transparent 45%), linear-gradient(135deg, #02241b 0%, #044e3b 55%, #580d17 100%)',
                  }}
                >
                  {/* Architectural grid lines */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                      backgroundSize: '26px 26px',
                    }}
                    aria-hidden="true"
                  />

                  {/* Top Row Pills */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="max-w-[58%] truncate rounded-full bg-gradient-to-r from-civic-red-700 to-civic-red-500 px-2.5 py-1 text-[9px] font-bold text-white shadow-sm sm:px-3 sm:text-[11px]">
                      {cardData.topLeftBadge}
                    </span>
                    <span className="shrink-0 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-right text-[9px] font-bold text-[#b7ebd6] backdrop-blur-xs sm:px-3 sm:text-[11px]">
                      {cardData.topRightArea}
                    </span>
                  </div>

                  {/* Middle Row: Candidate Text (left) + Larger Medallion Emblem (right) */}
                  <div className="relative z-10 my-auto grid grid-cols-[1.02fr_0.98fr] items-center gap-2 py-1">
                    <div className="min-w-0">
                      <div className="mb-0.5 text-[10px] font-bold text-yellow-300 sm:text-xs">
                        {cardData.candidateRoleTag}
                      </div>
                      <div className="font-display text-[17px] leading-[1.1] font-bold text-white sm:text-[1.72rem]">
                        <div>{cardData.candidateFirstName}</div>
                        <div className="text-[#9ee8c8]">{cardData.candidateLastName}</div>
                      </div>
                      <div className="my-1.5 h-1 w-16 rounded-full bg-gradient-to-r from-civic-red-500 to-emerald-400 sm:my-2 sm:w-20" />
                      <div className="text-[9.5px] font-semibold text-white/90 sm:text-xs">
                        {cardData.candidateAreaLine}
                      </div>

                      <div className="mt-2 rounded-xl border border-white/20 border-l-[3px] border-l-civic-red-500 bg-civic-green-950/75 px-2.5 py-1.5 text-[9.5px] leading-snug text-white/95 backdrop-blur-xs sm:mt-2.5 sm:px-3 sm:py-2 sm:text-[11.5px]">
                        {cardData.posterQuote}
                      </div>
                    </div>

                    {/* Larger Unclipped Candidate Portrait Medallion */}
                    <div className="flex items-center justify-center">
                      <div className="relative aspect-square w-full max-w-[235px] rounded-full p-1 ring-1 ring-dashed ring-white/30">
                        <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-white/90 bg-[#053322] shadow-[0_14px_30px_rgba(0,0,0,0.45)] ring-[3px] ring-civic-red-600">
                          <img
                            src={candidatePortrait}
                            alt={`${cardData.candidateFirstName} ${cardData.candidateLastName}`}
                            className="h-full w-full scale-[1.04] object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom White Supporter Card */}
                  <div className="relative z-10 flex items-center gap-2.5 overflow-hidden rounded-2xl bg-white p-2.5 pt-3 shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:gap-4 sm:p-4 sm:pt-4.5">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-civic-green-800 via-civic-red-600 to-civic-green-800" />

                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-[3px] border-civic-red-600 bg-civic-green-100 ring-2 ring-civic-green-800 sm:h-24 sm:w-24 sm:border-4 sm:ring-3">
                      {photoSrc ? (
                        <img
                          src={photoSrc}
                          alt={displayName}
                          className="h-full w-full object-cover"
                          style={{ transform: `scale(${photoZoom})` }}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-civic-green-900">
                          <CameraIcon size={20} />
                          <span className="mt-0.5 text-[9px] font-bold sm:text-[10.5px]">
                            {cardData.defaultPhotoText}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full bg-civic-red-50 px-2 py-0.5 text-[9px] font-bold tracking-wide text-civic-red-600 sm:px-2.5 sm:text-[11px]">
                        {cardData.supporterTag}
                      </span>
                      <div className="mt-0.5 truncate font-display text-[17px] leading-tight font-bold text-civic-green-900 sm:text-2xl">
                        {displayName}
                      </div>
                      {displayRole && (
                        <div className="truncate text-[10.5px] font-semibold text-ink-500 sm:text-xs">
                          {displayRole}
                        </div>
                      )}
                      <div className="mt-1 inline-block max-w-full truncate rounded-full bg-gradient-to-r from-civic-green-900 to-civic-green-800 px-2.5 py-0.5 text-[9.5px] font-bold text-white sm:mt-1.5 sm:px-3 sm:text-[11px]">
                        {selectedWard} • {cardData.candidateFirstName} {cardData.candidateLastName}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                className="btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-civic-red-700 to-civic-red-500 px-4 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(218,41,56,0.38)] transition hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-65"
              >
                <DownloadIcon />
                <span>
                  {isDownloading ? cardData.downloadingBtn : cardData.downloadBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-ink-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-civic-green-50"
              >
                <ShareIcon />
                <span>{cardData.shareBtn}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyCaption}
              className="mt-2.5 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white/95 transition hover:bg-white/15"
            >
              <CopyIcon />
              <span>
                {captionCopied ? cardData.copiedCaptionBtn : cardData.copyCaptionBtn}
              </span>
            </button>

            {shareNotice && (
              <div
                role="status"
                className="mt-2.5 rounded-lg border border-civic-green-700/40 bg-civic-green-900/80 px-3 py-2 text-center text-xs font-semibold text-[#b7ebd6]"
              >
                {shareNotice}
              </div>
            )}
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
