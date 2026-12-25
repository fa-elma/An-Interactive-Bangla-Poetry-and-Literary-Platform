import { useState } from 'react';
import {
  Crown,
  Check,
  Sparkles,
  Calendar,
  ShieldCheck,
  CreditCard,
  X,
  CheckCircle2,
  BookOpen,
  Truck,
  Percent,
  Clock,
  AlertCircle,
  ArrowRight,
  LogIn,
  Copy,
} from 'lucide-react';
import {
  SUBSCRIPTION_PLANS,
  toBanglaNumber,
  createSubscriptionId,
  FREE_TRIAL_DAYS,
  DEFAULT_PAYMENT_NUMBER,
} from '../data/literaryData';

export default function SubscriptionSection({
  currentUser,
  subscriptions,
  activeSubscription,
  trialStatus,
  paymentNumber = DEFAULT_PAYMENT_NUMBER,
  onStartFreeTrial,
  onSubscribe,
  onCancelSubscription,
  onOpenAuth,
  onNavigate,
}) {
  const [focusedCycle, setFocusedCycle] = useState('all'); // 'all' | 'weekly' | 'monthly' | 'yearly'
  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [payerAccount, setPayerAccount] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [confirmedReceipt, setConfirmedReceipt] = useState(null);
  const [copiedNum, setCopiedNum] = useState(false);

  const userSubscriptions = currentUser
    ? subscriptions.filter(
        (s) =>
          s.userEmail?.toLowerCase() === currentUser.email?.toLowerCase() ||
          s.userId === currentUser.id
      )
    : [];

  const handleSelectPlan = (plan) => {
    if (!currentUser) {
      onOpenAuth(
        'login',
        `“${plan.name}” সাবস্ক্রিপশন নেওয়ার জন্য অনুগ্রহ করে প্রথমে লগইন বা নিবন্ধন করুন।`
      );
      return;
    }
    setCheckoutPlan(plan);
    setConfirmedReceipt(null);
    setPayerAccount('');
    setTransactionId('');
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!checkoutPlan || !currentUser) return;

    const now = new Date();
    const expiry = new Date(
      now.getTime() + checkoutPlan.durationDays * 24 * 60 * 60 * 1000
    );
    const fmtOpts = { year: 'numeric', month: 'long', day: 'numeric' };

    const newSub = {
      id: createSubscriptionId(),
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      planId: checkoutPlan.id,
      planName: checkoutPlan.name,
      billingCycle: checkoutPlan.billingCycle,
      price: checkoutPlan.price,
      discountPercent: checkoutPlan.discountPercent,
      freeDelivery: checkoutPlan.freeDelivery,
      paymentMethod:
        paymentMethod === 'bkash'
          ? 'বিকাশ (bKash)'
          : paymentMethod === 'nagad'
          ? 'নগদ (Nagad)'
          : paymentMethod === 'rocket'
          ? 'রকেট (Rocket)'
          : 'কার্ড / ব্যাংক (Card)',
      transactionId:
        transactionId.trim() ||
        `TX-${String(Date.now()).slice(-6)}`,
      status: 'সক্রিয় (Active)',
      startDate: now.toLocaleDateString('bn-BD', fmtOpts),
      endDate: expiry.toLocaleDateString('bn-BD', fmtOpts),
      createdAt: now.toISOString(),
    };

    onSubscribe(newSub);
    setConfirmedReceipt(newSub);
  };

  const visiblePlans =
    focusedCycle === 'all'
      ? SUBSCRIPTION_PLANS
      : SUBSCRIPTION_PLANS.filter((p) => p.id === focusedCycle);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#1E1B18] via-[#6E1A1B] to-[#1F4E5B] text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3C663] text-[#1E1B18] text-xs font-extrabold">
              <Crown className="w-3.5 h-3.5" />
              সাহিত্যকানন মেম্বারশিপ ও সাবস্ক্রিপশন
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
              সাপ্তাহিক, মাসিক ও বাৎসরিক সাবস্ক্রিপশনে পান বিশেষ বই ছাড় ও প্রিমিয়াম পাঠ
            </h1>
            <p className="text-sm sm:text-base text-[#F5EFE6]/90 max-w-2xl leading-relaxed">
              আপনার প্রয়োজন অনুযায়ী ৭ দিনের সাপ্তাহিক পাস, ৩০ দিনের মাসিক সদস্যপদ কিংবা ৩৬৫ দিনের বাৎসরিক পৃষ্ঠপোষক পাস গ্রহণ করুন। প্রতিটি সক্রিয় সদস্যপদে গ্রন্থবিপণিতে বই ক্রয়ে তাৎক্ষণিক ডিসকাউন্ট যুক্ত হবে!
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
              <Percent className="w-5 h-5 text-[#F3C663] mx-auto mb-1" />
              <div className="font-heading text-lg font-extrabold">২৫% পর্যন্ত</div>
              <div className="text-[11px] text-white/80">বইয়ে সদস্য ছাড়</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
              <Truck className="w-5 h-5 text-[#F3C663] mx-auto mb-1" />
              <div className="font-heading text-lg font-extrabold">ফ্রি ডেলিভারি</div>
              <div className="text-[11px] text-white/80">বাৎসরিক পাসে</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
              <BookOpen className="w-5 h-5 text-[#F3C663] mx-auto mb-1" />
              <div className="font-heading text-lg font-extrabold">৩৬৫ দিন</div>
              <div className="text-[11px] text-white/80">নিরবচ্ছিন্ন পাঠ</div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Subscription Banner (if logged in and subscribed) */}
      {currentUser && activeSubscription && (
        <div className="rounded-2xl bg-gradient-to-r from-[#2E5A44] to-[#1F4E5B] text-white p-6 shadow-lg border border-[#F3C663]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3C663] text-[#1E1B18] text-xs font-extrabold">
                <Crown className="w-3.5 h-3.5" />
                সক্রিয় সদস্যপদ ({activeSubscription.billingCycle})
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-white/15 text-white">
                #{activeSubscription.id}
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold">
              আপনার বর্তমান প্ল্যান: {activeSubscription.planName}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/90">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#F3C663]" />
                শুরু: {activeSubscription.startDate} • মেয়াদ শেষ:{' '}
                <strong>{activeSubscription.endDate}</strong>
              </span>
              <span>•</span>
              <span className="font-bold text-[#F3C663]">
                ✓ গ্রন্থবিপণিতে {toBanglaNumber(activeSubscription.discountPercent)}% ছাড় সক্রিয়
                {activeSubscription.freeDelivery ? ' + ফ্রি ডেলিভারি' : ''}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('bookshop')}
              className="px-4 py-2.5 rounded-xl bg-[#F3C663] hover:bg-white text-[#1E1B18] text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>সদস্য ছাড়ে বই কিনুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onCancelSubscription(activeSubscription.id)}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-red-600/80 border border-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              সাবস্ক্রিপশন বাতিল করুন
            </button>
          </div>
        </div>
      )}

      {/* Free Trial Banner (when logged in without active paid subscription & not admin) */}
      {currentUser && currentUser.role !== 'admin' && !activeSubscription && (
        <div className="rounded-2xl bg-[#FAF3E3] border-2 border-[#C89D54] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          {trialStatus?.isActive ? (
            <>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#2E5A44] text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#F3C663]" />
                  <span>{toBanglaNumber(FREE_TRIAL_DAYS)} দিনের ফ্রি ট্রায়াল সক্রিয়</span>
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#1E1B18]">
                  আপনি এখন গল্প ও বই আনলিমিটেড পড়তে পারছেন
                </h3>
                <p className="text-xs sm:text-sm text-[#5E544C]">
                  ফ্রি ট্রায়াল শেষ হতে বাকি আছে প্রায়{' '}
                  <strong className="text-[#9E2A2B]">
                    {toBanglaNumber(trialStatus.daysLeft)} দিন ({toBanglaNumber(trialStatus.hoursLeft)} ঘন্টা)
                  </strong>
                  । নিরবচ্ছিন্ন পাঠ ও বই ছাড়ের জন্য যেকোনো প্ল্যান বেছে নিন।
                </p>
              </div>
            </>
          ) : !trialStatus?.hasStarted ? (
            <>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#9E2A2B] text-white text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#F3C663]" />
                  <span>প্রথম {toBanglaNumber(FREE_TRIAL_DAYS)} দিন সম্পূর্ণ ফ্রি!</span>
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#1E1B18]">
                  গল্প ও বই পড়ার জন্য ৩ দিনের ফ্রি ট্রায়াল উপভোগ করুন
                </h3>
                <p className="text-xs sm:text-sm text-[#5E544C]">
                  কোনো পেমেন্ট ছাড়াই এখনই ৩ দিনের ফ্রি ট্রায়াল চালু করে সকল ছোটগল্প ও বই পড়া শুরু করতে পারেন।
                </p>
              </div>
              <button
                onClick={onStartFreeTrial}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2E5A44] hover:bg-[#234735] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer shrink-0 self-start md:self-auto"
              >
                <Sparkles className="w-4 h-4 text-[#F3C663]" />
                <span>৩ দিনের ফ্রি ট্রায়াল চালু করুন</span>
              </button>
            </>
          ) : (
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold">
                ফ্রি ট্রায়াল মেয়াদোত্তীর্ণ
              </span>
              <h3 className="font-heading text-lg font-extrabold text-[#1E1B18]">
                আপনার ৩ দিনের ফ্রি ট্রায়ালের সময়সীমা শেষ হয়েছে
              </h3>
              <p className="text-xs sm:text-sm text-[#5E544C]">
                সকল গল্প ও বই পুনরায় পড়া চালিয়ে যেতে নিচ থেকে আপনার পছন্দের সাপ্তাহিক, মাসিক অথবা বাৎসরিক প্ল্যান নিন।
              </p>
            </div>
          )}
        </div>
      )}

      {/* Login reminder banner if guest */}
      {!currentUser && (
        <div className="rounded-2xl bg-[#FCF7EB] border border-[#DFC99B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#4A423B]">
            <AlertCircle className="w-5 h-5 text-[#9E2A2B] shrink-0" />
            <span>
              গল্প ও বই পড়ার জন্য নতুন অ্যাকাউন্ট খুললেই পাচ্ছেন প্রথম ৩ দিন সম্পূর্ণ ফ্রি ট্রায়াল! সাপ্তাহিক, মাসিক বা বাৎসরিক সদস্যপদ নিতে লগইন করুন।
            </span>
          </div>
          <button
            onClick={() =>
              onOpenAuth(
                'register',
                'নতুন অ্যাকাউন্ট খুললেই পাচ্ছেন গল্প ও বই পড়ার ৩ দিনের ফ্রি ট্রায়াল!'
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white text-xs font-bold cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>ফ্রি ট্রায়াল / লগইন</span>
          </button>
        </div>
      )}

      {/* Cycle Filter Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9E2A2B] block mb-1">
            সদস্যপদ প্যাকেজসমূহ
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1E1B18]">
            আপনার উপযোগী সাবস্ক্রিপশন প্ল্যান বেছে নিন
          </h2>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFE6D5] border border-[#DFC9A6] self-start">
          {[
            { id: 'all', label: 'সকল প্ল্যান (৩টি)' },
            { id: 'weekly', label: 'সাপ্তাহিক (Weekly)' },
            { id: 'monthly', label: 'মাসিক (Monthly)' },
            { id: 'yearly', label: 'বাৎসরিক (Yearly)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFocusedCycle(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                focusedCycle === tab.id
                  ? 'bg-[#9E2A2B] text-white shadow-xs'
                  : 'text-[#3D352E] hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div
        className={`grid gap-6 items-stretch ${
          visiblePlans.length === 1
            ? 'grid-cols-1 max-w-lg mx-auto'
            : 'grid-cols-1 lg:grid-cols-3'
        }`}
      >
        {visiblePlans.map((plan) => {
          const isCurrentPlan = activeSubscription?.planId === plan.id;
          const savingsPercent = Math.round(
            ((plan.originalPrice - plan.price) / plan.originalPrice) * 100
          );

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-[#FDFBF7] border-2 border-[#9E2A2B] shadow-xl lg:-translate-y-1'
                  : 'bg-[#FDFBF7] border border-[#E5DCCB] hover:border-[#C89D54] shadow-sm hover:shadow-lg'
              }`}
            >
              <div className="space-y-5">
                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: plan.accentColor }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F3C663]" />
                    <span>{plan.billingCycle} • {plan.englishName}</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#F3C663]/35 text-[#78350F] text-[11px] font-extrabold">
                    {plan.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="font-heading text-2xl font-extrabold text-[#1E1B18]">
                    {plan.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E544C] mt-1 leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                {/* Price Block */}
                <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#E5DCCB] flex items-baseline justify-between">
                  <div>
                    <span className="font-heading text-4xl font-extrabold text-[#9E2A2B]">
                      ৳ {toBanglaNumber(plan.price)}
                    </span>
                    <span className="text-sm font-semibold text-[#5E544C] ml-1.5">
                      / {plan.durationLabel}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#8C827A] line-through block">
                      ৳ {toBanglaNumber(plan.originalPrice)}
                    </span>
                    <span className="text-[11px] font-bold text-[#2E5A44]">
                      {toBanglaNumber(savingsPercent)}% সাশ্রয়
                    </span>
                  </div>
                </div>

                {/* Benefit Features */}
                <ul className="space-y-3 pt-1">
                  {plan.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#2B2622]"
                    >
                      <span
                        style={{ backgroundColor: `${plan.accentColor}1A` }}
                        className="p-1 rounded-full shrink-0 mt-0.5"
                      >
                        <Check
                          style={{ color: plan.accentColor }}
                          className="w-3.5 h-3.5 stroke-[2.75]"
                        />
                      </span>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA */}
              <div className="pt-6 mt-6 border-t border-[#EFE6D5]">
                <button
                  onClick={() => handleSelectPlan(plan)}
                  disabled={isCurrentPlan}
                  className={`w-full py-3.5 px-5 rounded-xl font-heading text-base font-bold transition-all flex items-center justify-center gap-2 ${
                    isCurrentPlan
                      ? 'bg-[#2E5A44]/15 text-[#2E5A44] border border-[#2E5A44]/40 cursor-default'
                      : plan.popular
                      ? 'bg-[#9E2A2B] hover:bg-[#7D2021] text-white shadow-md cursor-pointer'
                      : 'bg-[#1E1B18] hover:bg-[#332D27] text-white cursor-pointer'
                  }`}
                >
                  {isCurrentPlan ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>বর্তমানে সক্রিয় রয়েছে</span>
                    </>
                  ) : activeSubscription ? (
                    <>
                      <Crown className="w-4 h-4 text-[#F3C663]" />
                      <span>এই প্ল্যানে পরিবর্তন করুন</span>
                    </>
                  ) : (
                    <>
                      <Crown className="w-4 h-4 text-[#F3C663]" />
                      <span>{plan.billingCycle} সাবস্ক্রিপশন নিন</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Logged-in User's Subscription History */}
      {currentUser && userSubscriptions.length > 0 && (
        <div className="rounded-2xl bg-[#FDFBF7] border border-[#E5DCCB] p-6 space-y-4 shadow-2xs">
          <h3 className="font-heading text-xl font-bold text-[#1E1B18] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#9E2A2B]" />
            <span>আপনার সাবস্ক্রিপশন ইতিহাস ({toBanglaNumber(userSubscriptions.length)})</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5DCCB] text-xs text-[#6E655F] bg-[#F5EFE6]">
                  <th className="py-3 px-4 rounded-tl-xl">আইডি ও প্ল্যান</th>
                  <th className="py-3 px-4">ধরন ও সময়কাল</th>
                  <th className="py-3 px-4">মূল্য ও পেমেন্ট</th>
                  <th className="py-3 px-4 rounded-tr-xl">অবস্থা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE6D5]">
                {userSubscriptions.map((sub) => (
                  <tr key={sub.id}>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-[#1E1B18]">
                        {sub.planName}
                      </div>
                      <div className="font-mono text-xs text-[#6E655F]">
                        #{sub.id} • TxID: {sub.transactionId}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className="font-bold text-[#9E2A2B]">{sub.billingCycle}</span>
                      <div className="text-[#6E655F]">
                        {sub.startDate} — {sub.endDate}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className="font-heading text-base font-extrabold text-[#9E2A2B]">
                        ৳ {toBanglaNumber(sub.price)}
                      </span>
                      <div className="text-[#6E655F]">{sub.paymentMethod}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          sub.status?.includes('সক্রিয়')
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Interactive Subscription Checkout Modal */}
      {checkoutPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto"
          onClick={() => setCheckoutPlan(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#FAF6F0] border-2 border-[#D8CBB8] shadow-2xl overflow-hidden my-8"
          >
            <div className="px-6 py-5 bg-[#1E1B18] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Crown className="w-5 h-5 text-[#F3C663]" />
                <h3 className="font-heading text-xl font-bold">
                  {confirmedReceipt
                    ? 'সাবস্ক্রিপশন সক্রিয় হয়েছে!'
                    : 'সাবস্ক্রিপশন পেমেন্ট নিশ্চিত করুন'}
                </h3>
              </div>
              <button
                onClick={() => setCheckoutPlan(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {confirmedReceipt ? (
                <div className="p-6 rounded-2xl bg-[#FDFBF7] border-2 border-[#2E5A44] text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#2E5A44]/15 text-[#2E5A44] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44]">
                      সদস্যপদ রসিদ • {confirmedReceipt.id}
                    </span>
                    <h4 className="font-heading text-2xl font-extrabold text-[#1E1B18]">
                      অভিনন্দন, {confirmedReceipt.userName}!
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5E544C]">
                      আপনার <strong>{confirmedReceipt.planName}</strong> ({confirmedReceipt.billingCycle}) সফলভাবে চালু হয়েছে। এখন থেকে গ্রন্থবিপণিতে {toBanglaNumber(confirmedReceipt.discountPercent)}% সদস্য ছাড় পাবেন!
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F5EFE6] text-left space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#6E655F]">সদস্যের ইমেইল:</span>
                      <span className="font-bold">{confirmedReceipt.userEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6E655F]">প্ল্যান ও মেয়াদ:</span>
                      <span className="font-bold">
                        {confirmedReceipt.billingCycle} ({confirmedReceipt.endDate} পর্যন্ত)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6E655F]">পেমেন্ট মাধ্যম:</span>
                      <span className="font-bold">
                        {confirmedReceipt.paymentMethod} ({confirmedReceipt.transactionId})
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#D8CBB8] flex justify-between text-sm font-extrabold text-[#9E2A2B]">
                      <span>পরিশোধিত মূল্য:</span>
                      <span>৳ {toBanglaNumber(confirmedReceipt.price)}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => {
                        setCheckoutPlan(null);
                        onNavigate('bookshop');
                      }}
                      className="py-3 rounded-xl bg-[#2E5A44] hover:bg-[#234735] text-white font-bold text-xs cursor-pointer"
                    >
                      ছাড়ে বই কিনুন
                    </button>
                    <button
                      onClick={() => setCheckoutPlan(null)}
                      className="py-3 rounded-xl bg-[#9E2A2B] hover:bg-[#7D2021] text-white font-bold text-xs cursor-pointer"
                    >
                      সম্পন্ন করুন
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirmPayment} className="space-y-4">
                  {/* Selected Plan Summary */}
                  <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#DFC9A6] flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-[#9E2A2B] block">
                        {checkoutPlan.billingCycle} প্যাকেজ ({checkoutPlan.durationLabel})
                      </span>
                      <h4 className="font-heading text-lg font-extrabold text-[#1E1B18]">
                        {checkoutPlan.name}
                      </h4>
                      <span className="text-xs text-[#2E5A44] font-semibold">
                        ✓ বই ক্রয়ে {toBanglaNumber(checkoutPlan.discountPercent)}% ছাড়
                        {checkoutPlan.freeDelivery ? ' + ফ্রি ডেলিভারি' : ''}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-heading text-2xl font-extrabold text-[#9E2A2B] block">
                        ৳ {toBanglaNumber(checkoutPlan.price)}
                      </span>
                      <span className="text-[11px] text-[#7A6F66]">
                        {currentUser.name}
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#2B2622] flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-[#9E2A2B]" />
                      পেমেন্ট পদ্ধতি নির্বাচন করুন
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'bkash', label: 'বিকাশ (bKash)' },
                        { id: 'nagad', label: 'নগদ (Nagad)' },
                        { id: 'rocket', label: 'রকেট (Rocket)' },
                        { id: 'card', label: 'কার্ড / ব্যাংক' },
                      ].map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                            paymentMethod === pm.id
                              ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                              : 'bg-white text-[#2B2622] border-[#D8CBB8] hover:border-[#C89D54]'
                          }`}
                        >
                          {pm.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment Instructions + Inputs */}
                  <div className="p-4 rounded-2xl bg-[#FCF7EB] border border-[#C89D54] space-y-3">
                    {paymentMethod === 'card' ? (
                      <p className="text-xs text-[#78350F]">
                        ভিসা / মাস্টারকার্ড বা ডেবিট কার্ডের শেষ ৪টি ডিজিট ও রেফারেন্স নম্বর দিন:
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78350F]">
                        <span>
                          মার্চেন্ট/পেমেন্ট নম্বর{' '}
                          <strong className="font-mono text-[#9E2A2B] bg-white px-1.5 py-0.5 rounded border border-[#C89D54]/50">
                            {paymentNumber}
                          </strong>
                          -এ <strong>৳ {toBanglaNumber(checkoutPlan.price)}</strong> পেমেন্ট করে নিচের তথ্য দিন:
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(paymentNumber);
                            setCopiedNum(true);
                            setTimeout(() => setCopiedNum(false), 2000);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#C89D54] text-[11px] font-bold text-[#1E1B18] hover:bg-[#EFE6D5] cursor-pointer"
                        >
                          {copiedNum ? (
                            <Check className="w-3 h-3 text-[#2E5A44]" />
                          ) : (
                            <Copy className="w-3 h-3 text-[#9E2A2B]" />
                          )}
                          <span>{copiedNum ? 'কপি হয়েছে' : 'নম্বর কপি'}</span>
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4A423B] mb-1">
                          {paymentMethod === 'card'
                            ? 'কার্ড নম্বর (শেষ ৪ ডিজিট) *'
                            : 'প্রেরকের মোবাইল নম্বর *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={payerAccount}
                          onChange={(e) => setPayerAccount(e.target.value)}
                          placeholder={
                            paymentMethod === 'card' ? 'যেমন: 4821' : '01XXXXXXXXX'
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] bg-white text-xs focus:outline-none focus:border-[#9E2A2B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4A423B] mb-1">
                          ট্রানজেকশন আইডি (TxID) *
                        </label>
                        <input
                          type="text"
                          required
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          placeholder="যেমন: BK94K2L8"
                          className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] bg-white text-xs uppercase font-mono focus:outline-none focus:border-[#9E2A2B]"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#2E5A44] hover:bg-[#234735] text-white font-heading text-base font-bold shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#F3C663]" />
                    <span>
                      ৳ {toBanglaNumber(checkoutPlan.price)} পরিশোধ করে সদস্যপদ চালু করুন
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
