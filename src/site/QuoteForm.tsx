import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useT } from "./i18n";

const TYPES = ["arena-standard", "arena-tailor", "oem", "odm", "prototype", "other"] as const;
type EnquiryType = (typeof TYPES)[number];
const TYPE_LABEL: Record<EnquiryType, string> = {
  "arena-standard": "Robot Arena – Standard", "arena-tailor": "Robot Arena – Tailor-made", oem: "OEM", odm: "ODM", prototype: "Prototype", other: "Other",
};

const QuoteForm = ({ full = false, defaultType }: { full?: boolean; defaultType?: EnquiryType }) => {
  const t = useT();
  const [params] = useSearchParams();
  const initial = (TYPES as readonly string[]).includes(params.get("type") ?? "") ? (params.get("type") as EnquiryType) : defaultType ?? "arena-standard";
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", type: initial, venueType: "", venueSize: "", timeline: "", message: "", nda: false });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const isArena = f.type.startsWith("arena");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const labels: Record<EnquiryType, string> = {
    "arena-standard": t("Robot Arena – Standard", "機械人競技場－標準版"), "arena-tailor": t("Robot Arena – Tailor-made", "機械人競技場－度身訂造"),
    oem: "OEM", odm: "ODM", prototype: t("Prototype", "原型開發"), other: t("Other", "其他"),
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const lines = [
      `Company: ${f.company}`, f.phone && `Phone: ${f.phone}`,
      isArena && f.venueType && `Venue type: ${f.venueType}`, isArena && f.venueSize && `Venue size: ${f.venueSize}`,
      f.timeline && `Timeline: ${f.timeline}`, `NDA requested: ${f.nda ? "Yes" : "No"}`, f.message && `\n${f.message}`,
    ].filter(Boolean).join("\n");
    try {
      const pillar = TYPE_LABEL[f.type];
      const { error } = await supabase.from("enquiries").insert({ name: f.name, email: f.email, pillar_interest: pillar, message: lines });
      if (error) throw error;
      supabase.functions.invoke("send-enquiry-email", { body: { name: f.name, email: f.email, phone: f.phone, pillar_interest: pillar, message: lines } }).catch(() => undefined);
      setDone(true);
    } catch {
      toast.error(t("Something went wrong. Please try again.", "出現錯誤，請再試一次。"));
    } finally {
      setBusy(false);
    }
  };

  if (done) return (
    <div className="flex min-h-56 items-center gap-4 rounded-3xl border border-primary bg-primary/10 p-8">
      <Check className="text-primary" /><p className="text-lg">{t("Thanks — we'll reply from info@corporatelab.io shortly.", "謝謝！我們將盡快透過 info@corporatelab.io 回覆。")}</p>
    </div>
  );

  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <form onSubmit={submit} className="grid gap-3 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
      <input required maxLength={100} placeholder={t("Name", "姓名")} aria-label={t("Name", "姓名")} className={input} value={f.name} onChange={set("name")} />
      <input required maxLength={100} placeholder={t("Company", "公司")} aria-label={t("Company", "公司")} className={input} value={f.company} onChange={set("company")} />
      <input required type="email" maxLength={255} placeholder={t("Email", "電郵")} aria-label={t("Email", "電郵")} className={input} value={f.email} onChange={set("email")} />
      {full && <input maxLength={40} placeholder={t("Phone", "電話")} aria-label={t("Phone", "電話")} className={input} value={f.phone} onChange={set("phone")} />}
      <select aria-label={t("Enquiry type", "查詢類別")} className={`${input} ${full ? "sm:col-span-2" : ""}`} value={f.type} onChange={set("type")}>
        {TYPES.map((k) => <option key={k} value={k}>{labels[k]}</option>)}
      </select>
      {full && isArena && (
        <>
          <select aria-label={t("Venue type", "場地類型")} className={input} value={f.venueType} onChange={set("venueType")}>
            <option value="">{t("Venue type", "場地類型")}</option>
            <option value="Mall">{t("Mall", "商場")}</option><option value="Theme park">{t("Theme park", "主題樂園")}</option>
            <option value="Kids' centre">{t("Kids' centre", "兒童中心")}</option><option value="STEM centre">{t("STEM centre", "STEM 中心")}</option>
            <option value="Other">{t("Other", "其他")}</option>
          </select>
          <input maxLength={60} placeholder={t("Venue size (m²)", "場地面積（平方米）")} aria-label={t("Venue size", "場地面積")} className={input} value={f.venueSize} onChange={set("venueSize")} />
        </>
      )}
      {full && <input maxLength={100} placeholder={t("Timeline (e.g. Q2 2027)", "時間表（例如 2027 第二季）")} aria-label={t("Timeline", "時間表")} className={`${input} sm:col-span-2`} value={f.timeline} onChange={set("timeline")} />}
      <textarea maxLength={2000} rows={full ? 5 : 3} placeholder={t("Message", "訊息")} aria-label={t("Message", "訊息")} className={`${input} sm:col-span-2`} value={f.message} onChange={set("message")} />
      {full && (
        <label className="flex items-center gap-3 text-sm sm:col-span-2">
          <input type="checkbox" className="h-4 w-4 accent-primary" checked={f.nda} onChange={(e) => setF({ ...f, nda: e.target.checked })} />
          {t("Send me an NDA before we talk", "洽談前請先發送保密協議給我")}
        </label>
      )}
      <Button disabled={busy} size="lg" className="rounded-full sm:col-span-2">{busy ? t("Sending…", "傳送中…") : t("Send enquiry", "提交查詢")}<ArrowRight /></Button>
    </form>
  );
};

export default QuoteForm;
