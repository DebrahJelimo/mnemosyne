"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Carousel from "@/components/Carousel";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const collections = [
  {
    id: "episodic",
    title: "Episodic",
    tagline: "The time-traveling memories",
    inspiredBy: "The moments that changed you\nfirst loves, last goodbyes, the day everything shifted.",
    feelsLike: "Grounding, reflective, emotionally anchoring",
    wellness: "Emotional regulation & memory processing",
    notes: "Vetiver, warm amber, rain-soaked earth, wild fig",
    bg: "bg-forest",
    lightText: true,
  },
  {
    id: "semantic",
    title: "Semantic",
    tagline: "The knowledge that shapes you",
    inspiredBy: "The ideas and truths you carry\nlessons learned, words that stayed, worlds understood.",
    feelsLike: "Clarity, focus, intellectual calm",
    wellness: "Cognitive enhancement & mental clarity",
    notes: "Rosemary, white tea, cedar, bergamot",
    bg: "bg-spring",
    lightText: true,
  },
  {
    id: "procedural",
    title: "Procedural",
    tagline: "The rituals that sustain you",
    inspiredBy: "The daily rhythms\nmorning light through a window, the weight of a familiar cup, hands in soil.",
    feelsLike: "Calm, rhythmic, meditative",
    wellness: "Nervous system regulation & daily grounding",
    notes: "Hinoki wood, green tea, soft musk, linen",
    bg: "bg-moss",
    lightText: false,
  },
  {
    id: "spotlight",
    title: "Spotlight",
    tagline: "The cultures that inspire us all",
    inspiredBy: "Traditions worth preserving\ncurated stories from underrepresented communities and ancient practices.",
    feelsLike: "Connection, reverence, collective memory",
    wellness: "Cultural grounding & community healing",
    notes: "Rotating\neach edition features region-specific ingredients",
    bg: "bg-pebble",
    lightText: true,
  },
];

const products = [
  {
    name: "Still Water",
    collection: "Episodic",
    inspiredBy: "A childhood lake at dawn",
    feelsLike: "Deep calm & nostalgia",
    medium: "Full Ritual Kit",
  },
  {
    name: "Thesis",
    collection: "Semantic",
    inspiredBy: "The library at midnight",
    feelsLike: "Sharp focus & quiet pride",
    medium: "Spray + Balm",
  },
  {
    name: "Morning Pages",
    collection: "Procedural",
    inspiredBy: "The ritual of writing before the world wakes",
    feelsLike: "Gentle clarity & intention",
    medium: "Full Ritual Kit",
  },
  {
    name: "Xiang",
    collection: "Spotlight",
    inspiredBy: "The ancient Chinese art of incense ceremony",
    feelsLike: "Reverence & stillness",
    medium: "Balm Palette + Pearls",
  },
  {
    name: "Last August",
    collection: "Episodic",
    inspiredBy: "The summer that ended too soon",
    feelsLike: "Warm melancholy & gratitude",
    medium: "Spray",
  },
  {
    name: "Kōdō",
    collection: "Spotlight",
    inspiredBy: "The Japanese way of listening to incense",
    feelsLike: "Patience & presence",
    medium: "Full Ritual Kit",
  },
];

export default function CollectionsPage() {
  return (
    <>
      {/* Hero with Carousel */}
      <section className="relative bg-pebble pt-20">
        {/* Carousel — replace with your chosen images */}
        <Carousel
          images={[
            "/images/image-000.png",
            "/images/image-002.png",
            "/images/image-004.png",
          ]}
          alt="MNEMOSYNE scent inspiration"
          interval={5000}
        />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto max-w-4xl px-6 py-12 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] text-spring-light/60"
          >
            Scentories
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            Collections rooted
            <br />
            in <em className="text-spring-light">memory</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60"
          >
            Each collection maps to a type of human memory. Every fragrance
            carries two truths: the story that inspired it, and the wellness
            benefit it delivers.
          </motion.p>
        </motion.div>
      </section>

      {/* Memory Types */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid gap-8 md:grid-cols-2"
          >
            {collections.map((col) => (
              <motion.div
                key={col.id}
                variants={fadeUp}
                className="group overflow-hidden rounded-sm bg-mist transition-all duration-500 hover:shadow-lg"
              >
                {/* Color banner */}
                <div className={`${col.bg} px-8 py-10`}>
                  <p className={`text-xs uppercase tracking-[0.2em] ${col.lightText ? "text-cream/50" : "text-earth/60"}`}>
                    {col.tagline}
                  </p>
                  <h2 className={`mt-2 font-serif text-4xl ${col.lightText ? "text-cream" : "text-earth"}`}>
                    {col.title}
                  </h2>
                </div>

                {/* Details */}
                <div className="p-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone">
                        Inspired by
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-earth whitespace-pre-line">
                        {col.inspiredBy}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone">
                        Feels like
                      </p>
                      <p className="mt-1 text-sm italic text-forest">
                        {col.feelsLike}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone">
                        Wellness focus
                      </p>
                      <p className="mt-1 text-sm text-earth">{col.wellness}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone">
                        Signature notes
                      </p>
                      <p className="mt-1 text-sm italic text-weathered whitespace-pre-line">
                        {col.notes}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Individual Fragrances */}
      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-[0.3em] text-moss"
            >
              Featured fragrances
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-3xl text-earth md:text-5xl"
            >
              Stories worth wearing
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((p) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                className="group cursor-pointer rounded-sm bg-cream p-8 transition-all duration-500 hover:shadow-lg"
              >
                {/* Placeholder for product image */}
                <div className="mb-6 flex aspect-[4/5] items-center justify-center rounded-sm bg-mist">
                  <p className="font-serif text-4xl text-earth/10">
                    {p.name.charAt(0)}
                  </p>
                </div>
                <p className="text-xs uppercase tracking-wider text-moss">
                  {p.collection}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-earth">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-stone">
                  Inspired by{" "}
                  <span className="text-earth">{p.inspiredBy}</span>
                </p>
                <p className="mt-1 text-sm text-stone">
                  Feels like{" "}
                  <em className="text-forest">{p.feelsLike}</em>
                </p>
                <p className="mt-3 text-xs text-weathered">{p.medium}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone py-24 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="mx-auto max-w-3xl px-6 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-3xl text-cream md:text-5xl"
          >
            Not sure where to start?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-cream/60 whitespace-pre-line"
          >
            Let the Aroma Studio guide you to your perfect scent
            {"\n"}or help you create one that&apos;s entirely yours.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 bg-cream px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-forest transition-all hover:bg-cream/90"
            >
              Enter the Studio
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
