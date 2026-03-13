import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

const content = {
  en: {
    label: "The Vision",
    quote:
      "We didn't start CorporateLab because the world needed another consulting firm. We started it because too many brilliant founders are told to wait their turn — and we think that's bullshit.",
    body: "Capital shouldn't be a privilege. Intelligence shouldn't be gatekept. We're here to arm the underdogs, the misfits, the ones crazy enough to build something real — with AI that actually works, capital strategies that don't require a Goldman handshake, and infrastructure that scales before permission is granted.",
    closing: "This isn't a platform. It's a movement.",
    signature: "— The Founding Team",
  },
  zh: {
    label: "創辦人的話",
    quote:
      "我哋創辦 Goofly，唔係想幫你搵多一個熱門景點，而係因為我哋都試過——去完旅行，竟然比返工仲攰。",
    body: "好耐以來，旅行好似變咗做 Checklist：去呢度、食嗰度，影一張同全世界一模一樣嘅相。但我哋深信，旅行應該係一種 Therapy（治癒）。真正嘅旅行，係你無意中行入嗰條後巷、係嗰首啱啱好撞正日落嘅歌，係一種搵返自己節奏嘅感覺。\n\nGoofly 係一份送俾所有 Sidetrackers 嘅情書——獻給追求『靈魂共鳴』多過『打卡熱點』嘅你。我哋嘅科技蜂鳥 Kiwee 唔止係一個 AI，佢係你嘅數位夥伴，幫你喺喧鬧嘅世界入面，搵出最貼合你靈魂嘅角落。",
    closing: "我哋只係一群想改變探索方式嘅夢想家。加入我哋，一齊搵出專屬你嘅偏門路徑。",
    signature: "— Goofly 創辦團隊 🧡",
  },
};

const FounderSection = () => {
  const [lang, setLang] = useState<"en" | "zh">("en");
  const isMobile = useIsMobile();
  const showBoth = !isMobile;

  return (
    <section className="py-28 bg-gradient-subtle relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30 pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">
              {lang === "en" ? content.en.label : content.zh.label}
            </span>
          </motion.div>

          {/* Language toggle — only on mobile */}
          {!showBoth && (
            <div className="flex justify-center mb-10">
              <div className="inline-flex items-center gap-0 rounded-full border border-border/50 bg-card/60 backdrop-blur-sm p-1">
                <button
                  onClick={() => setLang("en")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    lang === "en"
                      ? "bg-accent text-accent-foreground shadow-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("zh")}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    lang === "zh"
                      ? "bg-accent text-accent-foreground shadow-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  中
                </button>
              </div>
            </div>
          )}

          {showBoth ? (
            /* Desktop: side-by-side */
            <div className="grid grid-cols-2 gap-10">
              <VisionCard lang="en" data={content.en} signatureExtra="Goofly 創辦團隊" />
              <VisionCard lang="zh" data={content.zh} />
            </div>
          ) : (
            /* Mobile: animated toggle */
            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <VisionCard
                  lang={lang}
                  data={content[lang]}
                  signatureExtra={lang === "en" ? "Goofly 創辦團隊" : undefined}
                />
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
};

interface VisionCardProps {
  lang: "en" | "zh";
  data: (typeof content)["en"];
  signatureExtra?: string;
}

const VisionCard = ({ data, signatureExtra }: VisionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="bg-card/40 border border-border/30 rounded-2xl p-8 md:p-12 backdrop-blur-sm"
    >
      {/* Main quote — oversized serif */}
      <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-bold text-foreground leading-snug mb-8 italic">
        "{data.quote}"
      </blockquote>

      {/* Body */}
      <div className="text-muted-foreground leading-relaxed font-light mb-6 text-sm sm:text-base space-y-4">
        {data.body.split("\n\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {/* Closing */}
      <p className="font-serif text-lg sm:text-xl font-bold text-gradient-accent italic mb-8">
        {data.closing}
      </p>

      {/* Signature */}
      <div className="flex items-center gap-3 pt-6 border-t border-border/30">
        <div className="w-8 h-[2px] bg-accent rounded-full" />
        <span className="text-foreground/70 text-sm font-medium tracking-wide">
          {data.signature}
          {signatureExtra && (
            <span className="text-muted-foreground ml-2">/ {signatureExtra}</span>
          )}
        </span>
      </div>
    </motion.div>
  );
};

export default FounderSection;
