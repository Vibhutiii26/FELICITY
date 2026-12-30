import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardFace } from "@/components/art/CardArt";
import { FloatingStars, Moon, Sparkle } from "@/components/ui/Decor";
import { CARD_BY_ID } from "@/data/deck";

const FAN = [
  { id: "the-high-priestess", angle: -26, z: 1 },
  { id: "the-moon", angle: -13, z: 2 },
  { id: "the-star", angle: 0, z: 5 },
  { id: "the-sun", angle: 13, z: 3 },
  { id: "the-empress", angle: 26, z: 2 },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lav-100 via-[#F1E9F7] to-bg" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-lav-200/50 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[24rem] w-[24rem] rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <FloatingStars density={8} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-20 pt-10 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-16 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-center md:text-left">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <Sparkle size={12} /> Tarot · Reflection · Self-discovery
          </p>
          <h1 id="hero-heading" className="text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Discover the story your <span className="font-deco italic text-gradient-gold">cards</span> hold.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-ink-soft sm:text-lg md:mx-0">
            Take a moment for yourself, explore the wisdom of tarot, and find a little clarity in the universe around you.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row md:justify-start">
            <Link to="/reading" className="btn btn-primary">
              <Sparkles size={18} /> Start Your Reading
            </Link>
            <Link to="/library" className="btn btn-ghost">
              Explore Tarot Cards <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>

        {/* Illustrated fan of cards */}
        <div className="relative mx-auto mt-6 h-[22rem] w-full max-w-[26rem] sm:h-[28rem] sm:max-w-[32rem] md:mt-0" role="img" aria-label="A fan of five illustrated tarot cards: The High Priestess, The Moon, The Star, The Sun and The Empress">
          <Moon className="absolute right-2 top-0 animate-float-slow" size={54} />
          <div className="absolute inset-0 animate-float-slow" style={{ animationDuration: "9s" }}>
            {FAN.map((f, i) => (
              <motion.div
                key={f.id}
                className="absolute bottom-0 left-1/2 w-[38%] -translate-x-1/2"
                style={{ transformOrigin: "50% 135%", zIndex: f.z, aspectRatio: "200 / 340", borderRadius: "7% / 4.1%", boxShadow: "0 18px 34px -16px rgba(80,60,110,0.55)", overflow: "hidden" }}
                initial={{ rotate: 0, opacity: 0, y: 40 }}
                animate={{ rotate: f.angle, opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <CardFace card={CARD_BY_ID[f.id]} />
              </motion.div>
            ))}
          </div>
          <Sparkle className="absolute left-2 top-[18%] animate-twinkle" size={22} />
          <Sparkle className="absolute bottom-[14%] right-0 animate-twinkle" size={16} color="#B9A5D0" />
        </div>
      </div>
    </section>
  );
}
