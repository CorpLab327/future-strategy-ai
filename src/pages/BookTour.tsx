import { useState } from "react";
import { format } from "date-fns";
import { zhTW } from "date-fns/locale";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { toast } from "sonner";
import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { PageHero } from "@/site/blocks";
import { useT } from "@/site/i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { TOUR_LAST_DATE, TOUR_SLOTS, chinaToday, tourDateError } from "../../supabase/functions/_shared/tour-availability";

const iso = (d: Date) => format(d, "yyyy-MM-dd");
const localDate = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

const BookTour = () => {
  const t = useT();
  const { language } = useLanguage();
  const zh = language === "zh-HK";
  const meta = SEO_ROUTES["/book-tour"];
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", visitors: "1", notes: "" });
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ date: string; time: string; emailed: boolean } | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const today = chinaToday();
  const pretty = (d: Date) => zh ? format(d, "yyyy年M月d日（EEEE）", { locale: zhTW }) : format(d, "EEEE, d MMMM yyyy");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) { toast.error(t("Please choose a date and a time.", "請選擇日期及時間。")); return; }
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("book-tour", {
        body: { name: f.name, email: f.email, company: f.company, phone: f.phone, visitors: Number(f.visitors), date: iso(date), time, notes: f.notes, language: zh ? "zh" : "en" },
      });
      if (error || !data?.success) throw error ?? new Error("failed");
      setDone({ date: pretty(date), time, emailed: Boolean(data.confirmation_sent) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error(t("We couldn't save your booking. Please try again or email info@corporatelab.io.", "未能儲存你的預約，請再試一次或電郵至 info@corporatelab.io。"));
    } finally {
      setBusy(false);
    }
  };

  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <Page title={t(meta.title, "預約參觀深圳研發中心｜Corporate Lab")} description={t(meta.description, "預約參觀 Corporate Lab 深圳研發中心。參觀時間為星期一至五上午 11 時至下午 5 時，中國公眾假期除外。")} path="/book-tour" hideTourCta>
      <PageHero eyebrow={t("Shenzhen R&D Center", "深圳研發中心")} title={t("Book your tour to our Shenzhen R&D Center", "預約參觀我們的深圳研發中心")} sub={t("Visits run Monday to Friday, 11am to 5pm (China time), except weekends and public holidays in China.", "參觀時間為星期一至五上午 11 時至下午 5 時（中國時間），週末及中國公眾假期除外。")} />
      <section className="px-5 pb-24 pt-4 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {done ? (
            <div role="status" className="flex max-w-3xl items-start gap-4 rounded-3xl border border-primary bg-primary/10 p-8">
              <CalendarCheck className="mt-1 shrink-0 text-primary" />
              <div>
                <p className="font-display text-2xl font-bold">{t("Your tour booking is received.", "已收到你的參觀預約。")}</p>
                <p className="mt-2 text-lg">{done.date} · {done.time} {t("(China time)", "（中國時間）")}</p>
                <p className="mt-3 text-base text-muted-foreground">{done.emailed
                  ? t("A confirmation email is on its way to you. Our team will reply with the address and arrival details.", "確認電郵已發送給你。我們的團隊會另行回覆，提供地址及到訪安排。")
                  : t("We couldn't send your confirmation email, but your booking is saved. Our team will contact you from info@corporatelab.io.", "確認電郵未能發出，但你的預約已儲存。我們的團隊會透過 info@corporatelab.io 聯絡你。")}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-start">
              <div className="rounded-3xl border border-border bg-card p-4 sm:p-6">
                <p className="mb-2 px-3 font-mono text-xs uppercase text-primary">{t("1 · Choose a date", "1 · 選擇日期")}</p>
                <Calendar mode="single" selected={date} onSelect={setDate} locale={zh ? zhTW : undefined} weekStartsOn={1}
                  fromDate={localDate(today)} toDate={localDate(TOUR_LAST_DATE)} defaultMonth={localDate(today)}
                  disabled={(d) => tourDateError(iso(d), today) !== null} className="pointer-events-auto" />
                <p className="mt-2 px-3 font-mono text-xs uppercase text-primary">{t("2 · Choose a time", "2 · 選擇時間")}</p>
                <div role="radiogroup" aria-label={t("Visit time", "參觀時間")} className="mt-3 grid grid-cols-3 gap-2 px-3 pb-2">
                  {TOUR_SLOTS.map((slot) => (
                    <button key={slot} type="button" role="radio" aria-checked={time === slot} onClick={() => setTime(slot)}
                      className={`rounded-xl border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring ${time === slot ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background hover:border-primary"}`}>{slot}</button>
                  ))}
                </div>
                <p className="px-3 text-xs text-muted-foreground">{t("Each visit lasts about one hour. Times are in China time (UTC+8).", "每次參觀約一小時，時間為中國時間（UTC+8）。")}</p>
              </div>
              <div className="grid gap-3 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
                <p className="font-mono text-xs uppercase text-primary sm:col-span-2">{t("3 · Your details", "3 · 你的資料")}</p>
                <input required maxLength={100} placeholder={t("Name", "姓名")} aria-label={t("Name", "姓名")} className={input} value={f.name} onChange={set("name")} />
                <input required maxLength={100} placeholder={t("Company", "公司")} aria-label={t("Company", "公司")} className={input} value={f.company} onChange={set("company")} />
                <input required type="email" maxLength={255} placeholder={t("Email", "電郵")} aria-label={t("Email", "電郵")} className={input} value={f.email} onChange={set("email")} />
                <input maxLength={40} placeholder={t("Phone", "電話")} aria-label={t("Phone", "電話")} className={input} value={f.phone} onChange={set("phone")} />
                <label className="flex items-center gap-3 text-sm sm:col-span-2">
                  <span className="shrink-0">{t("Number of visitors", "參觀人數")}</span>
                  <input required type="number" min={1} max={20} className={`${input} max-w-28`} value={f.visitors} onChange={set("visitors")} />
                </label>
                <textarea maxLength={1000} rows={4} placeholder={t("Anything you would like to see or discuss (optional)", "希望參觀或討論的內容（選填）")} aria-label={t("Notes", "備註")} className={`${input} sm:col-span-2`} value={f.notes} onChange={set("notes")} />
                <p className="text-sm text-muted-foreground sm:col-span-2" aria-live="polite">{date && time ? `${pretty(date)} · ${time}` : t("No date and time chosen yet.", "尚未選擇日期及時間。")}</p>
                <Button disabled={busy} size="lg" className="rounded-full sm:col-span-2">{busy ? t("Booking…", "預約中…") : t("Book my tour", "預約參觀")}<ArrowRight /></Button>
                <p className="text-xs text-muted-foreground sm:col-span-2">{t("We'll email your confirmation to the address above.", "確認電郵會發送至以上電郵地址。")}</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </Page>
  );
};
export default BookTour;
