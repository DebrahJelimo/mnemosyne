"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, MapPin, Mic, Camera, Clock, Layers } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const logFeatures = [
  {
    icon: BookOpen,
    title: "Written Entry",
    description: "Journal your moment in your own words\nas brief or as deep as you like.",
  },
  {
    icon: Mic,
    title: "Voice Note",
    description: "Speak your memory aloud. Sometimes the voice captures what words on a page cannot.",
  },
  {
    icon: Camera,
    title: "Photo",
    description: "Attach an image to anchor the visual. A face, a place, a fleeting detail.",
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Tag where it happened. Geography holds scent memory in powerful ways.",
  },
  {
    icon: Clock,
    title: "Mood & Time",
    description: "Record how you felt and when. Our AI uses this to recommend scents that match.",
  },
  {
    icon: Layers,
    title: "Scent Pairing",
    description: "The app recommends a fragrance to anchor the memory hence: \nbuilding your personal scent timeline.",
  },
];

const sampleEntries = [
  {
    date: "Feb 14, 2026",
    title: "First snow in the city",
    mood: "Quiet awe",
    memoryType: "Episodic",
    scentPairing: "Still Water\nVetiver & Rain-soaked Earth",
  },
  {
    date: "Feb 8, 2026",
    title: "Morning tea ritual, third week in a row",
    mood: "Grounded",
    memoryType: "Procedural",
    scentPairing: "Morning Pages\nHinoki Wood & Green Tea",
  },
  {
    date: "Jan 29, 2026",
    title: "Learned about Kōdō from grandmother's letters",
    mood: "Reverent",
    memoryType: "Semantic",
    scentPairing: "Kōdō\nAgarwood & White Smoke",
  },
];

export default function MemoryLogPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[70vh] items-center bg-forest pt-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto max-w-4xl px-6 py-24 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm uppercase tracking-[0.3em] text-spring-light/60"
          >
            Scent Diary
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            The Memory
            <br />
            <em className="text-spring-light">Log</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60"
          >
            A scent diary for the moments that matter. Log your experiences,
            and let fragrance become the bridge back to them.
          </motion.p>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-moss"
            >
              How it works
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-4xl text-earth md:text-5xl"
            >
              Capture a moment. Anchor it with scent.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-lg text-weathered whitespace-pre-line"
            >
              When something happens that you want to remember, open the log.
              Record it in any way that feels natural
              {"\n"}then let the app
              recommend a scent to seal the memory.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {logFeatures.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="rounded-sm bg-mist p-8 transition-all duration-500 hover:shadow-lg"
              >
                <feature.icon size={24} className="text-spring" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-xl text-earth">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-weathered whitespace-pre-line">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sample Timeline */}
      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-moss"
            >
              Your scent timeline
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-4xl text-earth md:text-5xl"
            >
              Every memory, organized
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-lg text-weathered whitespace-pre-line"
            >
              Entries are organized by memory type
              {"\n"}episodic, semantic, or procedural
              {"\n"}creating a living archive of your life in scent.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-12 flex flex-col gap-6"
          >
            {sampleEntries.map((entry) => (
              <motion.div
                key={entry.title}
                variants={fadeUp}
                className="rounded-sm bg-cream p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs text-stone">{entry.date}</span>
                  <span className="text-xs text-stone">·</span>
                  <span className="text-xs uppercase tracking-wider text-moss">
                    {entry.memoryType}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-earth">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm text-weathered">
                  Mood: <em className="text-earth">{entry.mood}</em>
                </p>
                <div className="mt-4 border-t border-mist pt-4">
                  <p className="text-xs uppercase tracking-wider text-stone">
                    Scent pairing
                  </p>
                  <p className="mt-1 text-sm italic text-forest whitespace-pre-line">
                    {entry.scentPairing}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-24 md:py-32">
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
            Start building your scent story
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-cream/60 whitespace-pre-line"
          >
            The Memory Log is available in the MNEMOSYNE app
            {"\n"}your analog-feeling
            digital companion for a more intentional life.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 bg-cream px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-forest transition-all hover:bg-cream/90"
            >
              Explore the Studio
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
