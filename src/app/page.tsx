"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Sparkles, Wind, Circle } from "lucide-react";
import Carousel from "@/components/Carousel";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const ritualSteps = [
  {
    icon: Droplets,
    step: "01",
    title: "Base Oil",
    subtitle: "The Foundation",
    description:
      "A skin-nourishing oil that adapts to your body chemistry\nmaking every ritual uniquely yours.",
  },
  {
    icon: Wind,
    step: "02",
    title: "Spray",
    subtitle: "The Heart",
    description:
      "The signature scent. The story's emotional center\nwhere 'Inspired by' comes to life.",
  },
  {
    icon: Circle,
    step: "03",
    title: "Scent Palette",
    subtitle: "The Intention",
    description:
      "Concentrated balms in a refillable compact. Applied to pulse points for targeted wellness.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Fragrance Pearls",
    subtitle: "The Aura",
    description:
      "A finishing dusting powder that adds luminosity and a gentle scent veil to the skin.",
  },
];

const featuredCollections = [
  {
    title: "Episodic",
    inspiredBy: "The moments that changed you",
    feelsLike: "Grounding & reflective",
    color: "bg-pebble",
  },
  {
    title: "Semantic",
    inspiredBy: "The knowledge that shaped you",
    feelsLike: "Clarity & focus",
    color: "bg-spring",
  },
  {
    title: "Procedural",
    inspiredBy: "The rituals that sustain you",
    feelsLike: "Calm & rhythmic",
    color: "bg-moss",
  },
  {
    title: "Spotlight",
    inspiredBy: "The cultures that inspire us all",
    feelsLike: "Connection & reverence",
    color: "bg-pebble",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        {/* Carousel background */}
        <div className="absolute inset-0">
          <Carousel
            images={[
              "/images/image-034.png",
              "/images/image-035.png",
              "/images/image-036.png",
              "/images/image-039.png",
              "/images/image-040.png",
              "/images/image-041.png",
            ]}
            alt="MNEMOSYNE"
            interval={2000}
            className="!aspect-auto !min-h-screen !h-full w-full"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 mx-auto max-w-4xl px-6 py-12 text-center"
        >
          {/* Light backdrop for black text readability — constrained so it doesn't overlap navbar */}
          <div className="absolute inset-0 -z-10 -mx-6 -mb-6 -mt-2 rounded-lg bg-cream/90 backdrop-blur-sm" />
          <div className="relative">
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-[0.3em] text-earth"
            >
              Neuroscience meets ancient wisdom
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-6 font-serif text-5xl leading-tight text-earth md:text-7xl lg:text-8xl"
            >
              Your memories
              <br />
              <em className="text-forest">deserve</em>
              <br />a fragrance
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-earth/90"
            >
              The first luxury fragrance house that treats scent as a wellness
              tool. Every ritual tells a story. Every layer has a purpose.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-6">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 bg-earth px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-earth/90"
              >
                Explore Collections
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/ritual"
                className="text-sm uppercase tracking-[0.15em] text-earth transition-colors hover:text-forest"
              >
                The Ritual
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
        >
          <div className="h-10 w-6 rounded-full border border-earth/40 p-1">
            <div className="h-2 w-full rounded-full bg-earth/60" />
          </div>
        </motion.div>
      </section>

      {/* ============ PHILOSOPHY ============ */}
      <section className="bg-cream py-24 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-3xl px-6 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] text-moss"
          >
            Beyond perfume
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-serif text-3xl leading-snug text-earth md:text-5xl"
          >
            Fragrance is not decoration.
            <br />
            It is a{" "}
            <em className="text-forest">tool for living.</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-weathered whitespace-pre-line"
          >
            Inspired by the Greek goddess of memory and remembrance, Mnemosyne
            bridges neuroscience with ancient Eastern wisdom
            {"\n"}creating layered
            scent rituals that help you feel, heal, and remember.
          </motion.p>
        </motion.div>
      </section>

      {/* ============ THE RITUAL PREVIEW ============ */}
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
              A new approach
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-3xl text-earth md:text-5xl"
            >
              The Layered Wellness Ritual
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-lg text-weathered whitespace-pre-line"
            >
              Four steps. Four mediums. One complete story
            {"\n"}where every layer
              serves both a narrative and therapeutic purpose.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {ritualSteps.map((step) => (
              <motion.div
                key={step.step}
                variants={fadeUp}
                className="group rounded-sm bg-cream p-8 transition-all duration-500 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <step.icon size={20} className="text-spring" />
                  <span className="text-xs tracking-wider text-stone">
                    Step {step.step}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-earth">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm italic text-moss">{step.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-weathered whitespace-pre-line">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-12 text-center"
          >
            <Link
              href="/ritual"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
            >
              Explore the full ritual
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ COLLECTIONS PREVIEW ============ */}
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
              className="text-xs uppercase tracking-[0.3em] text-moss"
            >
              Scentories
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-3xl text-earth md:text-5xl"
            >
              Collections rooted in memory
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-lg text-weathered whitespace-pre-line"
            >
              Each collection is mapped to a type of human memory
            {"\n"}blending
              storytelling with functional wellness benefits.
            </motion.p>
          </motion.div>

          {/* Horizontal scroll on mobile, grid on desktop */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4"
          >
            {featuredCollections.map((col) => (
              <motion.div
                key={col.title}
                variants={fadeUp}
                className="group min-w-[260px] flex-shrink-0 cursor-pointer md:min-w-0"
              >
                {/* Placeholder for collection imagery */}
                <div
                  className={`${col.color} flex aspect-[3/4] items-end rounded-sm p-6 transition-all duration-500 group-hover:shadow-xl`}
                >
                  <div>
                    <h3 className="font-serif text-3xl text-cream">
                      {col.title}
                    </h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-earth">
                    <span className="text-stone">Inspired by </span>
                    {col.inspiredBy}
                  </p>
                  <p className="mt-1 text-sm text-earth">
                    <span className="text-stone">Feels like </span>
                    <em>{col.feelsLike}</em>
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-12 text-center"
          >
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
            >
              View all collections
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ INSPIRED BY / FEELS LIKE ============ */}
      <section className="bg-stone py-24 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] text-spring-light/60"
          >
            Our framework
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-serif text-3xl text-cream md:text-5xl"
          >
            <em className="text-spring-light">Inspired by</em> the story.
            <br />
            <em className="text-spring-light">Feels like</em> the benefit.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-cream/60"
          >
            Every fragrance carries two truths: the narrative that gives it
            meaning, and the wellness benefit that gives it purpose. We believe
            scent should do both.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 border border-cream/30 px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:border-cream/60 hover:bg-cream/5"
            >
              Enter the Aroma Studio
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-mist py-24 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-3xl px-6 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-3xl text-earth md:text-5xl"
          >
            Your scent story begins here
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg text-weathered"
          >
            Discover wellness rituals rooted in tradition, backed by science,
            and crafted for you.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-6">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 bg-spring px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-spring-light"
            >
              Find Your Scent
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/library"
              className="text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
            >
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
