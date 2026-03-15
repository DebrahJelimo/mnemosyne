"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Wind, Circle, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.2 } },
};

const steps = [
  {
    number: "01",
    icon: Droplets,
    title: "Base Oil",
    role: "The Foundation",
    description:
      "A skin-healthy base oil that acts as a fragrance enhancer. Its formulation reacts differently based on your body chemistry\nmaking it universal yet deeply personal.",
    benefits: ["Nourishes skin barrier", "Enhances scent longevity", "Adapts to your chemistry"],
    color: "bg-stone/20",
    accent: "text-pebble",
  },
  {
    number: "02",
    icon: Wind,
    title: "Spray Fragrance",
    role: "The Heart",
    description:
      "The signature scent\nthe story's emotional center. This is where 'Inspired by' comes to life, carrying the narrative that defines the collection.",
    benefits: ["Full scent expression", "Emotional anchoring", "Memory association"],
    color: "bg-spring/10",
    accent: "text-spring",
  },
  {
    number: "03",
    icon: Circle,
    title: "Scent Palette",
    role: "The Intention",
    description:
      "Concentrated balms housed in a refillable compact with magnetic trays. Applied to pulse points for targeted wellness\nthis is where 'Feels like' lives.",
    benefits: ["Targeted application", "Refillable & sustainable", "Layered wellness benefits"],
    color: "bg-moss/15",
    accent: "text-moss",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Fragrance Pearls",
    role: "The Aura",
    description:
      "A finishing dusting powder that adds luminosity to the skin while providing a gentle scent veil. The ritual's closing gesture\nsubtle, radiant, complete.",
    benefits: ["Natural luminosity", "Scent refresh throughout the day", "Completes the ritual"],
    color: "bg-cream",
    accent: "text-stone",
  },
];

export default function RitualPage() {
  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[70vh] items-center bg-forest pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto max-w-4xl px-6 py-24 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.3em] text-spring-light/60"
          >
            A new approach to fragrance
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            The Layered
            <br />
            <em className="text-spring-light">Wellness</em> Ritual
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60 whitespace-pre-line"
          >
            Four steps. Four mediums. Each layer serves both a narrative and
            therapeutic purpose. They work beautifully alone
            {"\n"}but the story
            isn&apos;t complete without the full ritual.
          </motion.p>
        </motion.div>
      </section>

      {/* Ritual Steps */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <div className="flex flex-col gap-24">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={stagger}
                className={`flex flex-col gap-10 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                } md:items-center`}
              >
                {/* Visual placeholder */}
                <motion.div
                  variants={fadeUp}
                  className={`${step.color} flex aspect-square w-full items-center justify-center rounded-sm md:w-1/2`}
                >
                  <div className="text-center">
                    <step.icon size={48} className={step.accent} strokeWidth={1} />
                    <p className="mt-4 font-serif text-6xl text-earth/10">
                      {step.number}
                    </p>
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div variants={fadeUp} className="md:w-1/2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs tracking-wider text-stone">
                      Step {step.number}
                    </span>
                    <div className="h-px flex-1 bg-mist" />
                  </div>
                  <h2 className="mt-4 font-serif text-4xl text-earth">
                    {step.title}
                  </h2>
                  <p className="mt-1 font-serif text-lg italic text-moss">
                    {step.role}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-weathered whitespace-pre-line">
                    {step.description}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2">
                    {step.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-earth"
                      >
                        <div className="h-1 w-1 rounded-full bg-moss" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works together */}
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
            Each step is a standalone product.
            <br />
            <em className="text-forest">Together,</em> they tell the full story.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-weathered whitespace-pre-line"
          >
            The layered approach draws from Eastern traditions of scent
            ceremony
            {"\n"}where the act of application is as meaningful as the
            fragrance itself. Each medium delivers unique wellness benefits
            while building upon the scent narrative, creating a &quot;scentcare&quot;
            routine as intentional as skincare.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex items-center justify-center gap-6">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-forest px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-forest-light"
            >
              Explore Ritual Kits
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/studio"
              className="text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
            >
              Build Your Own
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
