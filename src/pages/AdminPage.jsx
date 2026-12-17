import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AboutJourneyEditor,
  EventsVoicesEditor,
  FieldInput,
  HeroStatsEditor,
  InitiativesEditor,
  SettingsContactEditor,
  VideosEditor,
  VisionEditor,
} from '../components/AdminEditors';
import { DownloadIcon, ShieldCheckIcon } from '../components/Icons';
import { PageBanner } from '../components/PortfolioSections';
import { useAppData } from '../context/useAppData';

export function AdminPage({ lang }) {
  const isBn = lang === 'bn';
  const {
    role,
    isAdmin,
    adminUsername,
    siteData,
    messages,
    admins,
    dbConnected,
    saveStatus,
    loginAsAdmin,
    logoutAdmin,
    updateLangData,
    saveAllNow,
    importAllData,
    resetAllData,
    deleteCitizenMessage,
    clearCitizenMessages,
    refreshMessages,
    createAdminAccount,
    deleteAdminAccount,
    refreshAdmins,
    importYouTubeChannel,
  } = useAppData();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const [newAdminUser, setNewAdminUser] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');
  const [newAdminConfirm, setNewAdminConfirm] = useState('');
  const [adminActionMsg, setAdminActionMsg] = useState({ type: '', text: '' });
  const [creatingAdmin, setCreatingAdmin] = useState(false);

  const [editLang, setEditLang] = useState(lang);
  const [activeTab, setActiveTab] = useState('hero');
  const [statusNotice, setStatusNotice] = useState('');
  const importInputRef = useRef(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsVerifying(true);
    setLoginError('');
    try {
      const res = await loginAsAdmin(username, password);
      if (res.ok) {
        setUsername('');
        setPassword('');
      } else if (res.serverError) {
        setLoginError(
          isBn
            ? 'সার্ভার বা NeonDB-এর সাথে সংযোগ পাওয়া যায়নি। .env সেটআপ যাচাই করুন।'
            : `Backend/NeonDB error: ${res.serverError}`
        );
      } else if (res.locked) {
        setLoginError(
          isBn
            ? `অনেকবার ভুল চেষ্টার কারণে ${res.waitSeconds} সেকেন্ড অপেক্ষা করুন।`
            : `Too many failed attempts. Please wait ${res.waitSeconds} seconds.`
        );
      } else {
        setLoginError(
          isBn
            ? 'ভুল ইউজারনেম বা পাসওয়ার্ড। আবার চেষ্টা করুন।'
            : 'Invalid username or password. Please try again.'
        );
      }
    } catch {
      setLoginError(
        isBn
          ? 'নিরাপত্তা যাচাইয়ে সমস্যা হয়েছে। আধুনিক ব্রাউজার ব্যবহার করুন।'
          : 'Security verification failed. Please use a modern HTTPS browser.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'khorshad-alam-site-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const ok = await importAllData(parsed);
        setStatusNotice(
          ok
            ? isBn
              ? 'JSON ডেটা NeonDB-তে সফলভাবে সংরক্ষিত হয়েছে!'
              : 'JSON data imported and saved to NeonDB!'
            : isBn
              ? 'সঠিক JSON ফাইল নির্বাচন করুন অথবা সার্ভার সংযোগ দেখুন।'
              : 'Invalid JSON file or server save failed.'
        );
      } catch {
        setStatusNotice(
          isBn ? 'JSON ফাইল পড়া যায়নি।' : 'Could not parse the selected JSON file.'
        );
      }
      setTimeout(() => setStatusNotice(''), 3500);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleReset = async () => {
    const ok = await resetAllData();
    setStatusNotice(
      ok
        ? isBn
          ? 'সব তথ্য NeonDB-তে ডিফল্ট অবস্থায় ফিরিয়ে আনা হয়েছে।'
          : 'All site data in NeonDB has been reset to defaults.'
        : isBn
          ? 'রিসেট করা যায়নি — সার্ভার সংযোগ দেখুন।'
          : 'Reset failed — check backend connection.'
    );
    setTimeout(() => setStatusNotice(''), 3500);
  };

  if (!isAdmin) {
    return (
      <>
        <PageBanner
          eyebrow={isBn ? 'রোল-ভিত্তিক অ্যাক্সেস নিয়ন্ত্রণ' : 'Role-Based Access Control'}
          title={isBn ? 'অ্যাডমিন পোর্টাল লগইন' : 'Admin Portal Sign In'}
          subtitle={
            isBn
              ? 'বর্তমান রোল: সাধারণ ব্যবহারকারী (General User)। ওয়েবসাইটের সব তথ্য পরিবর্তন করতে অ্যাডমিন হিসেবে লগইন করুন।'
              : 'Current Role: General User (Read-Only). Sign in as Admin to edit all website content.'
          }
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto w-full max-w-md px-5">
            <div className="overflow-hidden rounded-[22px] border border-border-soft bg-white p-6 shadow-[0_14px_38px_rgba(4,78,59,0.1)] sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-civic-green-800/15 bg-civic-green-50 px-3.5 py-2.5 text-xs font-bold text-civic-green-900">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheckIcon size={17} />
                  <span>
                    {isBn ? 'সক্রিয় ভূমিকা: সাধারণ ব্যবহারকারী' : `Active Role: ${role}`}
                  </span>
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] text-civic-red-600">
                  {isBn ? 'শুধু দেখার অনুমতি' : 'Read-Only'}
                </span>
              </div>

              <h2 className="mb-1.5 font-display text-2xl font-bold text-ink-900">
                {isBn ? 'অ্যাডমিন যাচাইকরণ' : 'Admin Authentication'}
              </h2>
              <p className="mb-5 text-sm text-ink-500">
                {isBn
                  ? 'সব কনটেন্ট সম্পাদনা, নতুন কার্যক্রম যোগ এবং বার্তা দেখতে আপনার অ্যাডমিন তথ্য দিন।'
                  : 'Enter your administrator credentials to manage all site sections and messages.'}
              </p>

              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-ink-900">
                    {isBn ? 'ইউজারনেম' : 'Username'}
                  </span>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    placeholder={isBn ? 'অ্যাডমিন ইউজারনেম' : 'Admin username'}
                    autoComplete="username"
                    className="min-h-[44px] rounded-xl border border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-ink-900 focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-ink-900">
                    {isBn ? 'পাসওয়ার্ড' : 'Password'}
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="min-h-[44px] rounded-xl border border-border-strong bg-[#fbfdfb] px-3.5 py-2.5 text-sm text-ink-900 focus:border-civic-green-800 focus:bg-white focus:ring-3 focus:ring-civic-green-800/15 focus:outline-none"
                  />
                </label>

                {loginError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-civic-red-600/30 bg-civic-red-50 px-3.5 py-2.5 text-xs font-bold text-civic-red-700"
                  >
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="btn-shimmer mt-1 min-h-[46px] cursor-pointer rounded-xl bg-civic-green-800 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,106,78,0.25)] transition hover:bg-civic-green-900 disabled:opacity-65"
                >
                  {isVerifying
                    ? isBn
                      ? 'যাচাই করা হচ্ছে...'
                      : 'Verifying...'
                    : isBn
                      ? 'অ্যাডমিন হিসেবে প্রবেশ করুন'
                      : 'Sign In as Admin'}
                </button>
              </form>

              <div className="mt-5 border-t border-border-soft pt-4 text-center">
                <Link
                  to="/"
                  className="text-xs font-bold text-civic-green-800 hover:underline"
                >
                  {isBn ? '← সাধারণ ওয়েবসাইটে ফিরে যান' : '← Back to Public Website'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  const handleCreateAdmin = async (event) => {
    event.preventDefault();
    setAdminActionMsg({ type: '', text: '' });

    if (newAdminPass !== newAdminConfirm) {
      setAdminActionMsg({
        type: 'error',
        text: isBn ? 'পাসওয়ার্ড দুটি মেলেনি।' : 'Passwords do not match.',
      });
      return;
    }

    setCreatingAdmin(true);
    const res = await createAdminAccount(newAdminUser, newAdminPass);
    setCreatingAdmin(false);

    if (res.ok) {
      setNewAdminUser('');
      setNewAdminPass('');
      setNewAdminConfirm('');
      setAdminActionMsg({
        type: 'success',
        text: isBn
          ? `নতুন অ্যাডমিন "${res.admin.username}" সফলভাবে তৈরি হয়েছে!`
          : `Admin "${res.admin.username}" created successfully!`,
      });
    } else {
      setAdminActionMsg({ type: 'error', text: res.error });
    }
  };

  const handleDeleteAdmin = async (adminItem) => {
    setAdminActionMsg({ type: '', text: '' });
    const res = await deleteAdminAccount(adminItem.id);
    if (res.ok) {
      setAdminActionMsg({
        type: 'success',
        text: isBn
          ? `অ্যাডমিন "${adminItem.username}" মুছে ফেলা হয়েছে।`
          : `Admin "${adminItem.username}" deleted.`,
      });
    } else {
      setAdminActionMsg({ type: 'error', text: res.error });
    }
  };

  const tabs = [
    { id: 'hero', label: isBn ? 'হিরো ও পরিসংখ্যান' : 'Hero & Stats' },
    { id: 'about', label: isBn ? 'পরিচিতি ও যাত্রা' : 'About & Journey' },
    { id: 'vision', label: isBn ? 'ভিশন ও ইশতেহার' : 'Vision' },
    { id: 'initiatives', label: isBn ? 'উদ্যোগ ও সাফল্য' : 'Initiatives' },
    { id: 'events', label: isBn ? 'কার্যক্রম ও মতামত' : 'Events & Voices' },
    {
      id: 'videos',
      label: isBn
        ? `ইউটিউব ভিডিও (${siteData[editLang]?.videos?.items?.length || 0})`
        : `YouTube (${siteData[editLang]?.videos?.items?.length || 0})`,
    },
    { id: 'settings', label: isBn ? 'কার্ড ও যোগাযোগ' : 'Card & Contact' },
    {
      id: 'inbox',
      label: isBn ? `বার্তা (${messages.length})` : `Inbox & Backup (${messages.length})`,
    },
    {
      id: 'admins',
      label: isBn ? `অ্যাডমিন (${admins.length})` : `Admins (${admins.length})`,
    },
  ];

  const activeData = siteData[editLang];
  const handleUpdateActive = (updater) => updateLangData(editLang, updater);

  return (
    <>
      <PageBanner
        eyebrow={isBn ? 'অ্যাডমিন কন্ট্রোল প্যানেল' : 'Admin Control Panel'}
        title={isBn ? 'সম্পূর্ণ ওয়েবসাইট ডেটা ব্যবস্থাপনা' : 'Manage All Website Data'}
        subtitle={
          isBn
            ? 'এখানে করা প্রতিটি পরিবর্তন বাংলা ও ইংরেজি উভয় সংস্করণে তাৎক্ষণিকভাবে প্রদর্শিত হবে।'
            : 'Edit content across both Bangla and English versions. Changes apply across the live site immediately.'
        }
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-5">
          {/* Top Admin Session & Language Control Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-civic-green-800/20 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-civic-green-800 px-3.5 py-1 text-xs font-bold text-white">
                <ShieldCheckIcon size={15} />
                <span>
                  {isBn
                    ? `অ্যাডমিন (${adminUsername || 'admin'})`
                    : `Admin (${adminUsername || 'admin'})`}
                </span>
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  !dbConnected || saveStatus === 'error'
                    ? 'bg-civic-red-50 text-civic-red-700'
                    : saveStatus === 'saving'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-civic-green-50 text-civic-green-800'
                }`}
              >
                {!dbConnected || saveStatus === 'error'
                  ? isBn
                    ? 'NeonDB সংযোগ বিচ্ছিন্ন'
                    : 'NeonDB Error'
                  : saveStatus === 'saving'
                    ? isBn
                      ? 'NeonDB-তে সেভ হচ্ছে...'
                      : 'Saving to NeonDB...'
                    : isBn
                      ? 'NeonDB-তে সংরক্ষিত'
                      : 'Synced with NeonDB'}
              </span>

              <div className="inline-flex items-center gap-1 rounded-xl border border-border-strong bg-[#f0f5f2] p-1">
                <button
                  type="button"
                  onClick={() => setEditLang('bn')}
                  className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold transition ${
                    editLang === 'bn'
                      ? 'bg-civic-green-800 text-white'
                      : 'text-ink-700 hover:text-civic-green-800'
                  }`}
                >
                  {isBn ? 'বাংলা কনটেন্ট' : 'Edit Bangla (bn)'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditLang('en')}
                  className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold transition ${
                    editLang === 'en'
                      ? 'bg-civic-red-600 text-white'
                      : 'text-ink-700 hover:text-civic-red-600'
                  }`}
                >
                  {isBn ? 'ইংরেজি কনটেন্ট' : 'Edit English (en)'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={saveAllNow}
                className="cursor-pointer rounded-xl bg-civic-green-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-green-900"
              >
                {isBn ? 'এখনই সেভ করুন' : 'Save Now'}
              </button>
              <Link
                to="/"
                className="rounded-xl border border-border-strong bg-[#f8faf8] px-3.5 py-2 text-xs font-bold text-ink-900 transition hover:bg-civic-green-50"
              >
                {isBn ? 'সাইট দেখুন' : 'View Live Site'}
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="cursor-pointer rounded-xl bg-civic-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-civic-red-700"
              >
                {isBn ? 'লগআউট (সাধারণ রোল)' : 'Switch to General User'}
              </button>
            </div>
          </div>

          {statusNotice && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-civic-green-700 bg-civic-green-50 px-4 py-3 text-sm font-bold text-civic-green-900"
            >
              {statusNotice}
            </div>
          )}

          {/* Section Tabs */}
          <div className="mb-6 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeTab === tab.id
                    ? 'border-civic-green-800 bg-civic-green-800 text-white shadow-sm'
                    : 'border-border-strong bg-white text-ink-700 hover:border-civic-green-800 hover:text-civic-green-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Editor Panel */}
          {activeTab === 'hero' && (
            <HeroStatsEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'about' && (
            <AboutJourneyEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'vision' && (
            <VisionEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'initiatives' && (
            <InitiativesEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'events' && (
            <EventsVoicesEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'videos' && (
            <VideosEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              onImportChannel={importYouTubeChannel}
              isBn={editLang === 'bn'}
              editLang={editLang}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsContactEditor
              data={activeData}
              onUpdate={handleUpdateActive}
              isBn={editLang === 'bn'}
            />
          )}
          {activeTab === 'inbox' && (
            <div className="flex flex-col gap-6">
              {/* Backup & Restore */}
              <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs sm:p-6">
                <h3 className="mb-2 font-display text-lg font-bold text-ink-900">
                  {isBn ? 'ডেটা ব্যাকআপ ও রিসেট' : 'Data Backup & Reset'}
                </h3>
                <p className="mb-4 text-xs text-ink-500 sm:text-sm">
                  {isBn
                    ? 'আপনার সব পরিবর্তন NeonDB (PostgreSQL) ডেটাবেজে সংরক্ষিত হয়। চাইলে JSON ব্যাকআপ ডাউনলোড বা ইমপোর্ট করতে পারেন।'
                    : 'All edits save directly to NeonDB (PostgreSQL). You can export or import a JSON backup anytime.'}
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-civic-green-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-civic-green-900"
                  >
                    <DownloadIcon size={16} />
                    <span>{isBn ? 'JSON ব্যাকআপ ডাউনলোড' : 'Export JSON Backup'}</span>
                  </button>

                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="cursor-pointer rounded-xl border border-border-strong bg-[#f8faf8] px-4 py-2.5 text-xs font-bold text-ink-900 hover:bg-civic-green-50"
                  >
                    {isBn ? 'JSON ইমপোর্ট করুন' : 'Import JSON Backup'}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-xl border border-civic-red-600/30 bg-civic-red-50 px-4 py-2.5 text-xs font-bold text-civic-red-700 hover:bg-civic-red-100"
                  >
                    {isBn ? 'ডিফল্ট ডেটায় রিসেট করুন' : 'Reset to Default Data'}
                  </button>
                </div>
              </div>

              {/* Citizen Messages Inbox */}
              <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-soft pb-3">
                  <h3 className="font-display text-lg font-bold text-ink-900">
                    {isBn ? 'নাগরিক বার্তাসমূহ' : 'Citizen Messages Inbox'}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={refreshMessages}
                      className="cursor-pointer rounded-lg border border-border-strong bg-[#f8faf8] px-3 py-1.5 text-xs font-bold text-ink-900 hover:bg-civic-green-50"
                    >
                      {isBn ? 'রিফ্রেশ' : 'Refresh'}
                    </button>
                    {messages.length > 0 && (
                      <button
                        type="button"
                        onClick={clearCitizenMessages}
                        className="cursor-pointer rounded-lg bg-civic-red-50 px-3 py-1.5 text-xs font-bold text-civic-red-600 hover:bg-civic-red-100"
                      >
                        {isBn ? 'সব মুছুন' : 'Clear All'}
                      </button>
                    )}
                  </div>
                </div>

                {messages.length === 0 ? (
                  <p className="py-6 text-center text-sm text-ink-500">
                    {isBn
                      ? 'এখনো কোনো নাগরিক বার্তা জমা পড়েনি।'
                      : 'No citizen messages submitted yet.'}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {messages.map((msg) => (
                      <article
                        key={msg.id}
                        className="rounded-xl border border-border-soft bg-[#f8faf8] p-4"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-ink-900">{msg.name}</span>
                            <span className="rounded-full bg-civic-green-100 px-2.5 py-0.5 text-xs font-bold text-civic-green-900">
                              {msg.topic}
                            </span>
                            {msg.ward && (
                              <span className="text-xs font-semibold text-ink-500">
                                ({msg.ward})
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteCitizenMessage(msg.id)}
                            className="cursor-pointer text-xs font-bold text-civic-red-600 hover:underline"
                          >
                            {isBn ? 'মুছুন' : 'Delete'}
                          </button>
                        </div>
                        <p className="mb-2 text-sm text-ink-700">{msg.message}</p>
                        <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink-500">
                          <span>📞 {msg.phone}</span>
                          <span>🕒 {new Date(msg.createdAt).toLocaleString()}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'admins' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Create New Admin */}
              <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs sm:p-6">
                <h3 className="mb-1.5 font-display text-lg font-bold text-ink-900">
                  {isBn ? 'নতুন অ্যাডমিন তৈরি করুন' : 'Create New Admin'}
                </h3>
                <p className="mb-4 text-xs text-ink-500 sm:text-sm">
                  {isBn
                    ? 'নতুন অ্যাডমিনের পাসওয়ার্ড NeonDB-তে সল্টেড PBKDF2-SHA256 হ্যাশ হিসেবে সংরক্ষিত হবে।'
                    : 'New admin passwords are stored in NeonDB as salted PBKDF2-SHA256 hashes.'}
                </p>

                <form onSubmit={handleCreateAdmin} className="flex flex-col gap-3.5">
                  <FieldInput
                    label={isBn ? 'নতুন ইউজারনেম (৩–৪০ অক্ষর)' : 'New Username (3-40 chars)'}
                    value={newAdminUser}
                    onChange={setNewAdminUser}
                    placeholder="e.g. coordinator_01"
                  />
                  <FieldInput
                    label={isBn ? 'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)' : 'Password (min 6 chars)'}
                    type="password"
                    value={newAdminPass}
                    onChange={setNewAdminPass}
                    placeholder="••••••••"
                  />
                  <FieldInput
                    label={isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
                    type="password"
                    value={newAdminConfirm}
                    onChange={setNewAdminConfirm}
                    placeholder="••••••••"
                  />

                  {adminActionMsg.text && (
                    <div
                      role="status"
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                        adminActionMsg.type === 'error'
                          ? 'border-civic-red-600/30 bg-civic-red-50 text-civic-red-700'
                          : 'border-civic-green-700/35 bg-civic-green-50 text-civic-green-900'
                      }`}
                    >
                      {adminActionMsg.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={creatingAdmin}
                    className="btn-shimmer mt-1 min-h-[44px] cursor-pointer rounded-xl bg-civic-green-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-civic-green-900 disabled:opacity-65"
                  >
                    {creatingAdmin
                      ? isBn
                        ? 'তৈরি হচ্ছে...'
                        : 'Creating...'
                      : isBn
                        ? '+ নতুন অ্যাডমিন যোগ করুন'
                        : '+ Create Admin'}
                  </button>
                </form>
              </div>

              {/* Existing Admins List */}
              <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-border-soft pb-3">
                  <h3 className="font-display text-lg font-bold text-ink-900">
                    {isBn ? 'নিবন্ধিত অ্যাডমিন তালিকা' : 'Admin Accounts'}
                  </h3>
                  <button
                    type="button"
                    onClick={refreshAdmins}
                    className="cursor-pointer rounded-lg border border-border-strong bg-[#f8faf8] px-3 py-1.5 text-xs font-bold text-ink-900 hover:bg-civic-green-50"
                  >
                    {isBn ? 'রিফ্রেশ' : 'Refresh'}
                  </button>
                </div>

                {admins.length === 0 ? (
                  <p className="py-6 text-center text-sm text-ink-500">
                    {isBn ? 'কোনো অ্যাডমিন পাওয়া যায়নি।' : 'No admin accounts loaded.'}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {admins.map((adminItem) => {
                      const isSelf = adminItem.username === adminUsername;
                      const isLast = admins.length <= 1;
                      const cannotDelete = isSelf || isLast;
                      return (
                        <article
                          key={adminItem.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-soft bg-[#f8faf8] p-4"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-ink-900">
                                {adminItem.username}
                              </span>
                              <span className="rounded-full bg-civic-green-100 px-2.5 py-0.5 text-[11px] font-bold text-civic-green-900">
                                {adminItem.role}
                              </span>
                              {isSelf && (
                                <span className="rounded-full bg-civic-red-50 px-2.5 py-0.5 text-[11px] font-bold text-civic-red-600">
                                  {isBn ? 'আপনি (সক্রিয়)' : 'You (Active)'}
                                </span>
                              )}
                            </div>
                            <div className="mt-1 text-xs text-ink-500">
                              {isBn ? 'তৈরির তারিখ: ' : 'Created: '}
                              {new Date(adminItem.createdAt).toLocaleString()}
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={cannotDelete}
                            title={
                              isSelf
                                ? isBn
                                  ? 'নিজের সক্রিয় অ্যাকাউন্ট মোছা যাবে না'
                                  : 'Cannot delete your active account'
                                : isLast
                                  ? isBn
                                    ? 'সর্বশেষ অ্যাডমিন মোছা যাবে না'
                                    : 'Cannot delete the last admin'
                                  : ''
                            }
                            onClick={() => handleDeleteAdmin(adminItem)}
                            className="cursor-pointer rounded-lg bg-civic-red-50 px-3 py-1.5 text-xs font-bold text-civic-red-600 transition hover:bg-civic-red-100 disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            {isBn ? 'মুছুন' : 'Delete'}
                          </button>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
