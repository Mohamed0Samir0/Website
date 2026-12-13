import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "../components/ui/Container";
import { useSeo } from "../lib/seo";
import { rpc } from "../lib/supabase";

type Goal = "family" | "employment" | "removal" | "humanitarian";
type Where = "inside" | "outside" | "unsure";

const goals: { id: Goal; label: string; note: string }[] = [
  { id: "family", label: "لمّ شمل الأسرة", note: "الزوج/الزوجة، الأب/الأم، الابن، أو الخطيب" },
  { id: "employment", label: "عمل أو استثمار", note: "H-1B، PERM، EB-2/EB-3، أو مستثمر" },
  { id: "removal", label: "قضية ترحيل", note: "معاد محكمة، احتجاز، أو إشعار حضور" },
  { id: "humanitarian", label: "لجوء أو وضع إنساني", note: "لجوء، DACA، TPS، U visa، أو VAWA" },
];

const wheres: { id: Where; label: string; note: string }[] = [
  { id: "inside", label: "جوه أمريكا", note: "بما في ذلك أي مركز احتجاز" },
  { id: "outside", label: "برّا أمريكا", note: "الاستشارة بالفيديو، والتوقيت يختلف" },
  { id: "unsure", label: "مش متأكد", note: "هنوضّحها في الاستشارة" },
];

const consultations: Record<Goal, { title: string; minutes: number }> = {
  family: { title: "استشارة لمّ شمل الأسرة", minutes: 45 },
  employment: { title: "استشارة عمل واستثمار", minutes: 30 },
  removal: { title: "استشارة قضية ترحيل", minutes: 30 },
  humanitarian: { title: "استشارة لجوء ووضع إنساني", minutes: 45 },
};

const slots = [
  { id: "sun", label: "الأحد ٧:٣٠ مساءً", place: "فيديو" },
  { id: "mon", label: "الاثنين ١١:٠٠ صباحًا", place: "في المكتب" },
  { id: "tue", label: "الثلاثاء ٦:٠٠ مساءً", place: "فيديو" },
];

const pill =
  "w-full rounded-xl border p-4 text-right transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]";

export default function ArabicIntake() {
  useSeo({
    title: "Arabic-first immigration intake — live demo | M.Heax",
    description:
      "A right-to-left, Arabic-first consultation intake for immigration firms: three questions, a named slot, and WhatsApp as the reply channel. Live demo by M.Heax.",
    path: "/live/arabic-intake",
  });

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [where, setWhere] = useState<Where | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [slot, setSlot] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const consultation = useMemo(() => (goal ? consultations[goal] : null), [goal]);
  const chosenSlot = useMemo(() => slots.find((s) => s.id === slot) ?? null, [slot]);

  const submit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await rpc<{ ok: boolean; reference?: string; slot?: string; error?: string }>(
        "submit_demo_intake",
        {
          p_demo: "arabic",
          p_goal: goal,
          p_location: where,
          p_name: name,
          p_email: email || null,
          p_phone: phone,
          p_slot: chosenSlot?.label ?? null,
          p_source_path: "/live/arabic-intake",
          p_user_agent: typeof navigator === "undefined" ? null : navigator.userAgent,
        }
      );
      if (!res?.ok) throw new Error(res?.error || "submit_failed");
      setReference(res.reference ?? null);
      setStep(5);
    } catch {
      setSubmitError("مش قادر أبعت الطلب دلوقتي. جرّب تاني بعد لحظة.");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setStep(1);
    setGoal(null);
    setWhere(null);
    setName("");
    setPhone("");
    setEmail("");
    setSlot(null);
    setReference(null);
    setSubmitError(null);
  };

  return (
    <div className="pb-28 pt-28 md:pt-36">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <span className="rounded-full border border-[var(--color-gold)]/50 px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-[var(--color-gold)]">
            Demo build — M.Heax
          </span>
          <Link
            to="/live/immigration-case-path"
            className="text-xs text-[var(--color-paper-dim)] underline underline-offset-4 hover:text-[var(--color-gold)]"
          >
            English version →
          </Link>
        </div>

        <div dir="rtl" lang="ar" className="font-arabic">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-[var(--color-paper)]">ريفانو للمحاماة</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                هجرة · أوستن، تكساس
              </p>
            </div>
            <p className="text-xs text-[var(--color-paper-dim)]">
              نتكلم العربية · واتساب أو مكالمة
            </p>
          </div>

          <h1 className="mt-10 max-w-3xl font-arabic text-4xl font-medium leading-[1.2] text-balance text-[var(--color-paper)] sm:text-5xl">
            قبل ما تكلّم محامي، جاوب ٣ أسئلة.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
            أسئلة قصيرة تحدّد نوع الاستشارة المناسب، وبعدها تختار معاد محدد — مش وعد بمكالمة، ومش
            انتظار على الإيميل.
          </p>

          <div className="mt-12 rounded-2xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-xs text-[var(--color-paper-dim)]">
                {step <= 3 ? `الخطوة ${step} من 3` : "اختيار المعاد"}
              </p>
              {step > 1 && step <= 4 && (
                <button
                  onClick={() => setStep((step - 1) as 1 | 2 | 3)}
                  className="text-xs text-[var(--color-paper-dim)] underline underline-offset-4 hover:text-[var(--color-gold)]"
                >
                  رجوع
                </button>
              )}
            </div>

            {step === 1 && (
              <div>
                <h2 className="font-arabic text-2xl text-[var(--color-paper)]">إيه اللي جابك؟</h2>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
                  الإجابة بتحدد نوع الاستشارة، مش بس الإيميل.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {goals.map((g) => {
                    const active = goal === g.id;
                    return (
                      <button
                        key={g.id}
                        onClick={() => setGoal(g.id)}
                        aria-pressed={active}
                        className={`${pill} ${
                          active
                            ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10"
                            : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60"
                        }`}
                      >
                        <span className="block text-sm font-medium text-[var(--color-paper)]">
                          {g.label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-[var(--color-paper-dim)]">
                          {g.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="font-arabic text-2xl text-[var(--color-paper)]">
                  انت جوه أمريكا ولا برّاها؟
                </h2>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
                  ده بيغيّر المسار والتوقيت.
                </p>
                <div className="mt-6 grid gap-3">
                  {wheres.map((w) => {
                    const active = where === w.id;
                    return (
                      <button
                        key={w.id}
                        onClick={() => setWhere(w.id)}
                        aria-pressed={active}
                        className={`${pill} ${
                          active
                            ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10"
                            : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60"
                        }`}
                      >
                        <span className="block text-sm font-medium text-[var(--color-paper)]">
                          {w.label}
                        </span>
                        <span className="mt-1 block text-xs text-[var(--color-paper-dim)]">
                          {w.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="font-arabic text-2xl text-[var(--color-paper)]">
                  نبعت التأكيد على فين؟
                </h2>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
                  مش بنطلب أرقام ملفات ولا مستندات ولا تفاصيل وضعك على الفورم.
                </p>
                <div className="mt-6 grid gap-4">
                  <label className="block">
                    <span className="text-xs text-[var(--color-paper-dim)]">الاسم بالكامل</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ink)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
                      placeholder="محمد أحمد"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-[var(--color-paper-dim)]">
                      رقم واتساب (مع كود الدولة)
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      dir="ltr"
                      className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ink)] px-3 py-2.5 text-left text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
                      placeholder="+1 512 555 0142"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-[var(--color-paper-dim)]">
                      إيميل (اختياري)
                    </span>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      dir="ltr"
                      className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ink)] px-3 py-2.5 text-left text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="font-arabic text-2xl text-[var(--color-paper)]">
                  اختار معاد الاستشارة
                </h2>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
                  {consultation?.title} · {consultation?.minutes} دقيقة · بتوقيت نيويورك
                </p>
                <div className="mt-6 grid gap-3">
                  {slots.map((s) => {
                    const active = slot === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => setSlot(s.id)}
                        aria-pressed={active}
                        className={`${pill} flex items-center justify-between gap-4 ${
                          active
                            ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10"
                            : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60"
                        }`}
                      >
                        <span className="text-sm font-medium text-[var(--color-paper)]">
                          {s.label}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                          {s.place}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {where === "outside" && (
                  <p className="mt-4 text-xs leading-relaxed text-[var(--color-paper-dim)]">
                    انت برّا أمريكا — كل المعادي بالفيديو، والتأكيد بيوصلك على واتساب.
                  </p>
                )}
              </div>
            )}

            {step === 5 && chosenSlot && consultation && (
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  تم
                </p>
                <h2 className="mt-3 font-arabic text-2xl text-[var(--color-paper)]">
                  الاستشارة محفوظة.
                </h2>
                <div className="mt-6 space-y-2 rounded-xl border border-[var(--color-line)] p-5 text-sm text-[var(--color-paper-dim)]">
                  <p>
                    <span className="text-[var(--color-paper)]">النوع:</span> {consultation.title} ·{" "}
                    {consultation.minutes} دقيقة
                  </p>
                  <p>
                    <span className="text-[var(--color-paper)]">المعاد:</span> {chosenSlot.label} ·{" "}
                    {chosenSlot.place}
                  </p>
                  <p>
                    <span className="text-[var(--color-paper)]">الاسم:</span> {name || "—"}
                  </p>
                  <p dir="ltr" className="text-left">
                    <span dir="rtl" className="text-[var(--color-paper)]">
                      واتساب:
                    </span>{" "}
                    {phone || "—"}
                  </p>
                  {reference && (
                    <p>
                      <span className="text-[var(--color-paper)]">رقم الطلب:</span>{" "}
                      <span dir="ltr" className="font-mono tracking-wider text-[var(--color-gold)]">
                        {reference}
                      </span>
                    </p>
                  )}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  هنبعتلك تأكيد على واتساب، وقبل المعاد بيوم تذكير. لو محتاج تغيّر المعاد، ردّ على
                  نفس الرسالة.
                </p>
                <button
                  onClick={reset}
                  className="mt-6 text-xs text-[var(--color-paper-dim)] underline underline-offset-4 hover:text-[var(--color-gold)]"
                >
                  ابدأ من الأول
                </button>
              </div>
            )}

            {step <= 4 && (
              <div className="mt-8 border-t border-[var(--color-line)] pt-6">
                {submitError && (
                  <p className="mb-4 text-xs text-[#e3a17a]">{submitError}</p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[11px] leading-relaxed text-[var(--color-paper-dim)]">
                    ديمو فقط — الطلب بيتحفظ في صندوق ديمو وبيوصل للمكتب، ومفيش معاد بيتحجز فعلاً.
                  </p>
                  <button
                    disabled={
                      submitting ||
                      (step === 1 && !goal) ||
                      (step === 2 && !where) ||
                      (step === 3 && (!name.trim() || !phone.trim())) ||
                      (step === 4 && !slot)
                    }
                    onClick={() => {
                      if (step === 4) {
                        void submit();
                        return;
                      }
                      setStep((step + 1) as 2 | 3 | 4 | 5);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold-soft)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {step === 3
                      ? "اعرض المعادي"
                      : step === 4
                        ? submitting
                          ? "بيتبعت…"
                          : "أكّد المعاد"
                        : "كمّل"}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--color-line)] p-5">
              <p className="text-xs font-medium text-[var(--color-gold)]">ليه عربي الأول</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                العميل اللي بيسأل ٩ بالليل بيكتب بلغته. الفورم الإنجليزي بيخليه يأجّل، مش يسأل.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-line)] p-5">
              <p className="text-xs font-medium text-[var(--color-gold)]">ليه واتساب</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                الإيميل بيتوه. واتساب بيوصل، وبيقلل الـ no-show لأن التذكير بيبقى في نفس المحادثة.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-line)] p-5">
              <p className="text-xs font-medium text-[var(--color-gold)]">إيه اللي بيتبعت للمكتب</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                نوع القضية، جوه/برّا، الاسم والرقم، والمعاد — من غير أرقام ملفات ولا مستندات.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
            This is a demo build by M.Heax, not a client engagement. The Arabic intake is the same
            three-question structure as the English one — same routing, same slot, different first
            language.
          </p>
          <Link
            to="/for-immigration-law"
            className="text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-soft)]"
          >
            See the immigration offer →
          </Link>
        </div>
      </Container>
    </div>
  );
}
