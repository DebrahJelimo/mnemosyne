"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Package, RefreshCw, Gem, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const features = [
  {
    icon: Package,
    title: "Product Tracker",
    description:
      "See every product you own at a glance\norganized by collection, medium, and ritual kit.",
  },
  {
    icon: Gem,
    title: "Charm Collection",
    description:
      "Track every charm earned from your Scentories bottles. Watch your collection grow.",
  },
  {
    icon: RefreshCw,
    title: "Refill Reminders",
    description:
      "Get gentle nudges when your favorite scent is running low. One-tap refill ordering.",
  },
  {
    icon: Clock,
    title: "Scent Journey Timeline",
    description:
      "A visual history of every scent you've worn\nwhen, where, and how it made you feel.",
  },
];

export default function MyCollectionPage() {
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
            Your Space
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            My
            <br />
            <em className="text-spring-light">Collection</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60 whitespace-pre-line"
          >
            Your personal vault
            {"\n"}every product, every charm, every scent memory in one place. Built around your unique journey.
          </motion.p>
        </motion.div>
      </section>

      {/* Features */}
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
              Features
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-4xl text-earth md:text-5xl"
            >
              Everything you own, beautifully organized
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-8 sm:grid-cols-2"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="rounded-sm bg-mist p-10 transition-all duration-500 hover:shadow-lg"
              >
                <feature.icon size={28} className="text-spring" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-2xl text-earth">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-weathered whitespace-pre-line">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Preview */}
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
            Your scent wardrobe,
            <br />
            <em className="text-forest">always with you</em>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-weathered whitespace-pre-line"
          >
            My Collection lives in the MNEMOSYNE app
            {"\n"}a personal space where
            your products, rituals, and memories converge. No clutter, no
            noise. Just your story, beautifully kept.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-6">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-forest px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-forest-light"
            >
              Start Your Collection
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/memory-log"
              className="text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
            >
              Memory Log
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
