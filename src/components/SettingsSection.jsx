import { useState } from 'react';
import {
  Settings,
  User,
  ShieldCheck,
  Crown,
  BookOpen,
  LogIn,
  LogOut,
  CheckCircle2,
  Sparkles,
  Clock,
  ArrowRight,
  Save,
  Palette,
  Type,
  PackageCheck,
} from 'lucide-react';
import { toBanglaNumber, FREE_TRIAL_DAYS } from '../data/literaryData';

export default function SettingsSection({
  currentUser,
  activeSubscription,
  trialStatus,
  ordersCount,
  readerPrefs,
  onUpdateReaderPrefs,
  onUpdateProfile,
  onStartFreeTrial,
  onOpenAuth,
  onLogout,
  onOpenOrders,
  onNavigate,
  onEnterAdminDashboard,
}) {
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [savedBanner, setSavedBanner] = useState(false);

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!currentUser || !name.trim()) return;
    onUpdateProfile({
      name: name.trim(),
      bio: bio.trim(),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#1E1B18] via-[#2D241E] to-[#9E2A2B] text-white p-6 sm:p-9 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#F3C663] text-xs font-bold">
            <Settings className="w-3.5 h-3.5" />
            ব্যক্তিগত সেটিংস ও অ্যাকাউন্ট নিয়ন্ত্রণ
          </span>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold">
            সাহিত্যকানন সেটিংস কেন্দ্র
          </h1>
          <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
            আপনার প্রোফাইল তথ্য, ৩ দিনের ফ্রি ট্রায়াল ও সাবস্ক্রিপশনের অবস্থা এবং সাহিত্য পাঠের পছন্দের থিম ও ফন্ট সাইজ এখান থেকে নিয়ন্ত্রণ করুন।
          </p>
        </div>

        {currentUser ? (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-right">
              <div className="text-xs text-[#F3C663] font-bold">
                {currentUser.role === 'admin' ? '🛡️ অ্যাডমিন অ্যাকাউন্ট' : '✍️ লেখক ও পাঠক'}
              </div>
              <div className="font-heading font-bold text-sm text-white">
                {currentUser.name}
              </div>
            </div>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>লগআউট</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() =>
              onOpenAuth(
                'login',
                'আপনার প্রোফাইল, ৩ দিনের ফ্রি ট্রায়াল ও সেটিংস সংরক্ষণ করতে অনুগ্রহ করে লগইন করুন।'
              )
            }
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F3C663] hover:bg-white text-[#1E1B18] text-sm font-extrabold shadow-md transition-colors cursor-pointer self-start md:self-auto"
          >
            <LogIn className="w-4 h-4" />
            <span>লগইন / নিবন্ধন করুন</span>
          </button>
        )}
      </div>

      {/* Admin Dashboard Entry Card — Visible ONLY when currentUser.role === 'admin' */}
      {currentUser?.role === 'admin' && (
        <div className="rounded-3xl bg-gradient-to-r from-[#1F4E5B] to-[#2E5A44] text-white p-6 sm:p-8 border-2 border-[#F3C663]/60 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3C663] text-[#1E1B18] text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4" />
              অ্যাডমিন অনুমোদন সক্রিয়
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              প্রশাসনিক ড্যাশবোর্ড ও ডাটাবেস নিয়ন্ত্রণ
            </h2>
            <p className="text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed">
              আপনি একজন অনুমোদিত অ্যাডমিন। নিচের বাটনে ক্লিক করে সকল সাহিত্য রচনা, গ্রন্থবিপণির বই, গ্রাহক অর্ডার, সাবস্ক্রিপশন ও ব্যবহারকারী ব্যবস্থাপনায় প্রবেশ করুন।
            </p>
          </div>
          <button
            onClick={onEnterAdminDashboard}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#F3C663] hover:bg-white text-[#1E1B18] font-heading font-extrabold text-sm sm:text-base shadow-lg transition-all shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5 text-[#9E2A2B]" />
            <span>অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করুন</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Account Profile */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-[#FDFBF7] border border-[#E5DCCB] p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#EFE6D5]">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-[#9E2A2B]/10 text-[#9E2A2B]">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#1E1B18]">
                    প্রোফাইল ও লেখক পরিচিতি
                  </h2>
                  <p className="text-xs text-[#6E655F]">
                    সাহিত্যকাননে আপনার প্রকাশিত নাম ও পরিচিতি হালনাগাদ করুন
                  </p>
                </div>
              </div>
              {currentUser?.joinedDate && (
                <span className="text-xs px-3 py-1 rounded-full bg-[#F3ECE1] text-[#5E544C] font-semibold">
                  যুক্ত হয়েছেন: {currentUser.joinedDate}
                </span>
              )}
            </div>

            {currentUser ? (
              <form onSubmit={handleProfileSave} className="space-y-4">
                {savedBanner && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>আপনার প্রোফাইল তথ্য সফলভাবে সংরক্ষিত হয়েছে!</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2B2622] mb-1.5">
                      প্রদর্শিত নাম *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#9E2A2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B2622] mb-1.5">
                      ইমেইল ঠিকানা
                    </label>
                    <input
                      type="email"
                      disabled
                      value={currentUser.email}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5DCCB] bg-[#EFE6D5]/70 text-sm text-[#6E655F] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B2622] mb-1.5">
                    লেখক ও পাঠক পরিচিতি (Bio)
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="আপনার সাহিত্যপ্রীতি ও লেখালিখি সম্পর্কে লিখুন..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#9E2A2B]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {ordersCount > 0 && (
                    <button
                      type="button"
                      onClick={onOpenOrders}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8CBB8] bg-white hover:bg-[#EFE6D5] text-xs font-bold text-[#1E1B18] cursor-pointer"
                    >
                      <PackageCheck className="w-4 h-4 text-[#2E5A44]" />
                      <span>আমার বইয়ের অর্ডারসমূহ ({toBanglaNumber(ordersCount)})</span>
                    </button>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer ml-auto"
                  >
                    <Save className="w-4 h-4" />
                    <span>পরিবর্তন সংরক্ষণ করুন</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-[#FAF6F0] border border-dashed border-[#D8CBB8] text-center space-y-3">
                <p className="font-heading text-lg font-bold text-[#1E1B18]">
                  আপনি এখনো লগইন করেননি
                </p>
                <p className="text-xs sm:text-sm text-[#6E655F] max-w-md mx-auto">
                  আপনার অ্যাকাউন্টে লগইন করলে প্রোফাইল সম্পাদনা, ৩ দিনের ফ্রি ট্রায়াল চালু ও সাবস্ক্রিপশন পরিচালনা করতে পারবেন।
                </p>
                <button
                  onClick={() =>
                    onOpenAuth(
                      'login',
                      'প্রোফাইল ও সাবস্ক্রিপশন সেটিংস ব্যবহার করতে অনুগ্রহ করে লগইন করুন।'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white text-xs font-bold cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>লগইন / নিবন্ধন করুন</span>
                </button>
              </div>
            )}
          </div>

          {/* Reading Preferences */}
          <div className="rounded-3xl bg-[#FDFBF7] border border-[#E5DCCB] p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFE6D5]">
              <div className="p-2.5 rounded-xl bg-[#1F4E5B]/10 text-[#1F4E5B]">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#1E1B18]">
                  পাঠশালা রিডার পছন্দসমূহ
                </h2>
                <p className="text-xs text-[#6E655F]">
                  কবিতা, চিঠি, গল্প ও বই পড়ার ডিফল্ট থিম ও অক্ষরের মাপ নির্ধারণ করুন
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-[#2B2622] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#9E2A2B]" />
                  <span>ডিফল্ট পঠন থিম</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'sepia', label: 'পার্চমেন্ট', swatch: 'bg-[#FAF3E3]' },
                    { id: 'light', label: 'সাদা', swatch: 'bg-white' },
                    { id: 'dark', label: 'রাত্রি', swatch: 'bg-[#181615] text-white' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        onUpdateReaderPrefs({ ...readerPrefs, theme: t.id })
                      }
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                        readerPrefs.theme === t.id
                          ? 'border-[#9E2A2B] ring-2 ring-[#9E2A2B]/25 bg-[#9E2A2B]/5'
                          : 'border-[#D8CBB8] hover:border-[#9E2A2B]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full border border-[#D8CBB8] ${t.swatch}`}
                      />
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-xs font-bold text-[#2B2622] flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5 text-[#9E2A2B]" />
                    <span>ডিফল্ট ফন্ট সাইজ</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#EFE6D5] text-[#9E2A2B]">
                    {toBanglaNumber(readerPrefs.fontSize)}px
                  </span>
                </label>
                <input
                  type="range"
                  min={15}
                  max={25}
                  step={2}
                  value={readerPrefs.fontSize}
                  onChange={(e) =>
                    onUpdateReaderPrefs({
                      ...readerPrefs,
                      fontSize: Number(e.target.value),
                    })
                  }
                  className="w-full accent-[#9E2A2B] cursor-pointer mt-2"
                />
                <div className="flex justify-between text-[11px] text-[#6E655F]">
                  <span>ছোট ({toBanglaNumber(15)}px)</span>
                  <span>মাঝারি ({toBanglaNumber(19)}px)</span>
                  <span>বড় ({toBanglaNumber(25)}px)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Subscription & 3-Day Free Trial Status */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#FDFBF7] border border-[#E5DCCB] p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#EFE6D5]">
              <div className="p-2.5 rounded-xl bg-[#F3C663]/30 text-[#9E2A2B]">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#1E1B18]">
                  গল্প ও বই পাঠের সদস্যপদ
                </h2>
                <p className="text-xs text-[#6E655F]">
                  প্রথম {toBanglaNumber(FREE_TRIAL_DAYS)} দিন ফ্রি ট্রায়াল ও সক্রিয় সাবস্ক্রিপশন অবস্থা
                </p>
              </div>
            </div>

            {currentUser?.role === 'admin' ? (
              <div className="p-4 rounded-2xl bg-[#2E5A44]/10 border border-[#2E5A44]/30 space-y-2">
                <div className="text-xs font-extrabold text-[#2E5A44] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  অ্যাডমিন আনলিমিটেড অ্যাক্সেস সক্রিয়
                </div>
                <p className="text-xs text-[#3D352E] leading-relaxed">
                  অ্যাডমিন অ্যাকাউন্ট হিসেবে সকল কবিতা, পত্র, গল্প ও বই সম্পূর্ণ পড়া এবং পরিচালনায় আপনার পূর্ণ অধিকার রয়েছে।
                </p>
              </div>
            ) : activeSubscription ? (
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#2E5A44] to-[#1F4E5B] text-white space-y-3 shadow-md">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3C663] text-[#1E1B18] text-xs font-extrabold">
                  <Crown className="w-3.5 h-3.5" />
                  <span>{activeSubscription.billingCycle} সদস্যপদ সক্রিয়</span>
                </div>
                <h3 className="font-heading text-xl font-bold">
                  {activeSubscription.planName}
                </h3>
                <p className="text-xs text-white/90">
                  মেয়াদ শেষ: <strong>{activeSubscription.endDate}</strong> • গ্রন্থবিপণিতে{' '}
                  {toBanglaNumber(activeSubscription.discountPercent)}% ছাড় সক্রিয়।
                </p>
                <button
                  onClick={() => onNavigate('subscriptions')}
                  className="w-full py-2.5 rounded-xl bg-white text-[#1E1B18] hover:bg-[#F3C663] text-xs font-extrabold transition-colors cursor-pointer"
                >
                  সদস্যপদ পরিচালনা করুন →
                </button>
              </div>
            ) : currentUser && trialStatus?.isActive ? (
              <div className="p-5 rounded-2xl bg-[#FCF7EB] border-2 border-[#C89D54] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E2A2B] text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#F3C663]" />
                  <span>৩ দিনের ফ্রি ট্রায়াল চলছে</span>
                </div>
                <h3 className="font-heading text-lg font-extrabold text-[#1E1B18]">
                  গল্প ও বই সম্পূর্ণ আনলক করা আছে
                </h3>
                <p className="text-xs text-[#5E544C] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#9E2A2B]" />
                  <span>
                    বাকি আছে: প্রায়{' '}
                    <strong>
                      {toBanglaNumber(trialStatus.daysLeft)} দিন (
                      {toBanglaNumber(trialStatus.hoursLeft)} ঘন্টা)
                    </strong>
                  </span>
                </p>
                <button
                  onClick={() => onNavigate('subscriptions')}
                  className="w-full py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  সাপ্তাহিক / মাসিক / বাৎসরিক প্ল্যান দেখুন →
                </button>
              </div>
            ) : currentUser && !trialStatus?.hasStarted ? (
              <div className="p-5 rounded-2xl bg-[#FAF3E3] border-2 border-[#C89D54] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E5A44] text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#F3C663]" />
                  <span>প্রথম {toBanglaNumber(FREE_TRIAL_DAYS)} দিন ফ্রি!</span>
                </div>
                <h3 className="font-heading text-lg font-extrabold text-[#1E1B18]">
                  বিনামূল্যে ৩ দিনের ফ্রি ট্রায়াল চালু করুন
                </h3>
                <p className="text-xs text-[#5E544C] leading-relaxed">
                  কবিতা ও পত্র সবার জন্য উন্মুক্ত। সকল গল্প ও বইয়ের পাঠ আনলক করতে এখনই কোনো খরচ ছাড়াই ৩ দিনের ফ্রি ট্রায়াল চালু করুন।
                </p>
                <button
                  onClick={onStartFreeTrial}
                  className="w-full py-3 rounded-xl bg-[#2E5A44] hover:bg-[#234735] text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  এখনই ৩ দিনের ফ্রি ট্রায়াল চালু করুন
                </button>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#F5EFE6] border border-[#DFC9A6] space-y-3">
                <div className="text-xs font-extrabold text-[#9E2A2B]">
                  {currentUser && trialStatus?.isExpired
                    ? 'আপনার ৩ দিনের ফ্রি ট্রায়াল শেষ হয়েছে'
                    : 'গল্প ও বই পড়তে ট্রায়াল বা সদস্যপদ প্রয়োজন'}
                </div>
                <p className="text-xs text-[#5E544C] leading-relaxed">
                  কবিতা ও চিঠি যেকোনো সময় বিনামূল্যে পড়তে পারবেন। গল্প ও বইয়ের সম্পূর্ণ পাঠ এবং বই কেনায় ডিসকাউন্ট পেতে সাপ্তাহিক, মাসিক বা বাৎসরিক প্ল্যান নিন।
                </p>
                <button
                  onClick={() => onNavigate('subscriptions')}
                  className="w-full py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  সাবস্ক্রিপশন প্ল্যান গ্রহণ করুন →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
