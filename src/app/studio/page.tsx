"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Search, Palette, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const intentions = [
  { id: "calm", label: "Calm & Grounded", description: "Settle into stillness", icon: "🌊" },
  { id: "focus", label: "Focus & Clarity", description: "Sharpen your mind", icon: "🔮" },
  { id: "energy", label: "Energy & Uplift", description: "Awaken your senses", icon: "☀️" },
  { id: "comfort", label: "Comfort & Healing", description: "Gentle restoration", icon: "🌿" },
  { id: "connection", label: "Connection & Love", description: "Open your heart", icon: "🕊️" },
  { id: "remember", label: "Remember & Reflect", description: "Honor what matters", icon: "🌙" },
];

const scentFamilies = [
  { id: "woody", label: "Woody & Earthy", notes: "Cedar, vetiver, sandalwood, moss", color: "bg-pebble/20" },
  { id: "fresh", label: "Fresh & Aquatic", notes: "Rain, green tea, cucumber, sea salt", color: "bg-spring/15" },
  { id: "floral", label: "Soft Floral", notes: "Jasmine, peony, neroli, ylang ylang", color: "bg-stone/15" },
  { id: "herbal", label: "Herbal & Aromatic", notes: "Rosemary, lavender, sage, thyme", color: "bg-moss/15" },
  { id: "warm", label: "Warm & Resinous", notes: "Amber, frankincense, myrrh, vanilla", color: "bg-stone/25" },
  { id: "citrus", label: "Citrus & Bright", notes: "Bergamot, yuzu, grapefruit, lemon", color: "bg-spring/10" },
];

const mediums = [
  { id: "full", label: "Full Ritual Kit", description: "Oil + Spray + Balm + Pearls\nthe complete story" },
  { id: "spray", label: "Spray Only", description: "The signature scent on its own" },
  { id: "balm", label: "Scent Palette", description: "Concentrated balm compact\ntargeted & portable" },
  { id: "pearls", label: "Fragrance Pearls", description: "Luminous finishing powder" },
];

export default function StudioPage() {
  const [mode, setMode] = useState<"choose" | "discover" | "create">("choose");
  const [createStep, setCreateStep] = useState(0);
  const [selections, setSelections] = useState({
    intention: "",
    scentFamily: "",
    medium: "",
  });

  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[60vh] items-center bg-pebble pt-20">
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
            Aroma Studio
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            Your scent,
            <br />
            your <em className="text-spring-light">story</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60 whitespace-pre-line"
          >
            Whether you know exactly what you&apos;re looking for or want to be
            surprised
            {"\n"}the studio is your space to explore.
          </motion.p>
        </motion.div>
      </section>

      {/* Studio Content */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <AnimatePresence mode="wait">
            {mode === "choose" && (
              <motion.div
                key="choose"
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                variants={stagger}
                className="grid gap-8 md:grid-cols-2"
              >
                {/* Discover Path */}
                <motion.button
                  variants={fadeUp}
                  onClick={() => setMode("discover")}
                  className="group rounded-sm bg-mist p-12 text-left transition-all duration-500 hover:shadow-lg"
                >
                  <Search size={32} className="text-spring" strokeWidth={1.5} />
                  <h2 className="mt-6 font-serif text-3xl text-earth">
                    Help me discover
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-weathered whitespace-pre-line">
                    Describe a feeling, a memory, a moment
                    {"\n"}and we&apos;ll match you
                    with fragrances that capture it. No expertise needed.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-forest opacity-0 transition-opacity group-hover:opacity-100">
                    Begin
                    <ArrowRight size={16} />
                  </div>
                </motion.button>

                {/* Create Path */}
                <motion.button
                  variants={fadeUp}
                  onClick={() => setMode("create")}
                  className="group rounded-sm bg-mist p-12 text-left transition-all duration-500 hover:shadow-lg"
                >
                  <Palette size={32} className="text-moss" strokeWidth={1.5} />
                  <h2 className="mt-6 font-serif text-3xl text-earth">
                    Create my ritual
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-weathered whitespace-pre-line">
                    Choose your intentions, explore scent families, and build a
                    personalized wellness ritual
                    {"\n"}layer by layer.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-forest opacity-0 transition-opacity group-hover:opacity-100">
                    Begin
                    <ArrowRight size={16} />
                  </div>
                </motion.button>
              </motion.div>
            )}

            {mode === "discover" && (
              <motion.div
                key="discover"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <button
                  onClick={() => setMode("choose")}
                  className="mb-8 flex items-center gap-2 text-sm text-weathered transition-colors hover:text-earth"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <div className="mx-auto max-w-2xl text-center">
                  <Search size={32} className="mx-auto text-spring" strokeWidth={1.5} />
                  <h2 className="mt-6 font-serif text-3xl text-earth md:text-4xl">
                    Tell us what you&apos;re feeling
                  </h2>
                  <p className="mt-3 text-base text-weathered whitespace-pre-line">
                    Describe a memory, a mood, a place, a texture
                    {"\n"}anything.
                    There are no wrong answers.
                  </p>

                  <div className="mt-10">
                    <textarea
                      placeholder="I want something that feels like early morning rain on a forest trail... or the warmth of a cup of tea on a cold night..."
                      className="h-40 w-full resize-none rounded-sm border border-mist bg-mist/50 p-6 font-serif text-lg text-earth placeholder:text-stone/50 focus:border-moss focus:outline-none"
                    />
                  </div>

                  <button className="mt-8 inline-flex items-center gap-2 bg-forest px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-forest-light">
                    Find my scent
                    <Sparkles size={16} />
                  </button>

                  <p className="mt-4 text-xs text-stone">
                    Our matching system will suggest fragrances and layering
                    combinations based on your description.
                  </p>
                </div>
              </motion.div>
            )}

            {mode === "create" && (
              <motion.div
                key="create"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <button
                  onClick={() => {
                    if (createStep > 0) setCreateStep(createStep - 1);
                    else setMode("choose");
                  }}
                  className="mb-8 flex items-center gap-2 text-sm text-weathered transition-colors hover:text-earth"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                {/* Progress */}
                <div className="mb-12 flex gap-2">
                  {["Intention", "Scent Family", "Medium", "Your Ritual"].map(
                    (label, i) => (
                      <div key={label} className="flex-1">
                        <div
                          className={`h-1 rounded-full transition-all ${
                            i <= createStep ? "bg-forest" : "bg-mist"
                          }`}
                        />
                        <p
                          className={`mt-2 text-xs ${
                            i <= createStep ? "text-earth" : "text-stone"
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    )
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {/* Step 1: Intention */}
                  {createStep === 0 && (
                    <motion.div
                      key="intention"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h2 className="font-serif text-3xl text-earth md:text-4xl">
                        What do you want to feel?
                      </h2>
                      <p className="mt-2 text-base text-weathered">
                        Choose the intention behind your ritual.
                      </p>
                      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {intentions.map((int) => (
                          <button
                            key={int.id}
                            onClick={() => {
                              setSelections({ ...selections, intention: int.id });
                              setCreateStep(1);
                            }}
                            className={`group rounded-sm p-6 text-left transition-all duration-300 hover:shadow-md ${
                              selections.intention === int.id
                                ? "bg-forest text-cream"
                                : "bg-mist hover:bg-mist/80"
                            }`}
                          >
                            <span className="text-2xl">{int.icon}</span>
                            <h3
                              className={`mt-3 font-serif text-xl ${
                                selections.intention === int.id
                                  ? "text-cream"
                                  : "text-earth"
                              }`}
                            >
                              {int.label}
                            </h3>
                            <p
                              className={`mt-1 text-sm ${
                                selections.intention === int.id
                                  ? "text-cream/70"
                                  : "text-weathered"
                              }`}
                            >
                              {int.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Scent Family */}
                  {createStep === 1 && (
                    <motion.div
                      key="scent"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h2 className="font-serif text-3xl text-earth md:text-4xl">
                        What draws you in?
                      </h2>
                      <p className="mt-2 text-base text-weathered whitespace-pre-line">
                        Explore scent families
                    {"\n"}trust your instincts.
                      </p>
                      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {scentFamilies.map((fam) => (
                          <button
                            key={fam.id}
                            onClick={() => {
                              setSelections({
                                ...selections,
                                scentFamily: fam.id,
                              });
                              setCreateStep(2);
                            }}
                            className={`group rounded-sm p-6 text-left transition-all duration-300 hover:shadow-md ${
                              selections.scentFamily === fam.id
                                ? "bg-forest text-cream"
                                : `${fam.color}`
                            }`}
                          >
                            <h3
                              className={`font-serif text-xl ${
                                selections.scentFamily === fam.id
                                  ? "text-cream"
                                  : "text-earth"
                              }`}
                            >
                              {fam.label}
                            </h3>
                            <p
                              className={`mt-2 text-sm italic ${
                                selections.scentFamily === fam.id
                                  ? "text-cream/70"
                                  : "text-weathered"
                              }`}
                            >
                              {fam.notes}
                            </p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Medium */}
                  {createStep === 2 && (
                    <motion.div
                      key="medium"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h2 className="font-serif text-3xl text-earth md:text-4xl">
                        How do you want to wear it?
                      </h2>
                      <p className="mt-2 text-base text-weathered whitespace-pre-line">
                        Choose your preferred medium
                    {"\n"}or go all in with the
                        full ritual.
                      </p>
                      <div className="mt-10 grid gap-4 sm:grid-cols-2">
                        {mediums.map((med) => (
                          <button
                            key={med.id}
                            onClick={() => {
                              setSelections({ ...selections, medium: med.id });
                              setCreateStep(3);
                            }}
                            className={`group rounded-sm p-6 text-left transition-all duration-300 hover:shadow-md ${
                              selections.medium === med.id
                                ? "bg-forest text-cream"
                                : "bg-mist"
                            }`}
                          >
                            <h3
                              className={`font-serif text-xl ${
                                selections.medium === med.id
                                  ? "text-cream"
                                  : "text-earth"
                              }`}
                            >
                              {med.label}
                            </h3>
                            <p
                              className={`mt-2 text-sm ${
                                selections.medium === med.id
                                  ? "text-cream/70"
                                  : "text-weathered"
                              }`}
                            >
                              <span className="whitespace-pre-line">{med.description}</span>
                            </p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Preview */}
                  {createStep === 3 && (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="mx-auto max-w-2xl text-center"
                    >
                      <Sparkles
                        size={32}
                        className="mx-auto text-moss"
                        strokeWidth={1.5}
                      />
                      <h2 className="mt-6 font-serif text-3xl text-earth md:text-4xl">
                        Your ritual is ready
                      </h2>
                      <p className="mt-3 text-base text-weathered">
                        Here&apos;s what we&apos;ve crafted based on your
                        selections.
                      </p>

                      <div className="mt-10 rounded-sm bg-mist p-10 text-left">
                        <div className="space-y-6">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-stone">
                              Intention
                            </p>
                            <p className="mt-1 font-serif text-xl text-earth">
                              {intentions.find((i) => i.id === selections.intention)?.label}
                            </p>
                          </div>
                          <div className="h-px bg-cream" />
                          <div>
                            <p className="text-xs uppercase tracking-wider text-stone">
                              Scent Family
                            </p>
                            <p className="mt-1 font-serif text-xl text-earth">
                              {scentFamilies.find((f) => f.id === selections.scentFamily)?.label}
                            </p>
                            <p className="mt-1 text-sm italic text-weathered">
                              {scentFamilies.find((f) => f.id === selections.scentFamily)?.notes}
                            </p>
                          </div>
                          <div className="h-px bg-cream" />
                          <div>
                            <p className="text-xs uppercase tracking-wider text-stone">
                              Medium
                            </p>
                            <p className="mt-1 font-serif text-xl text-earth">
                              {mediums.find((m) => m.id === selections.medium)?.label}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <button className="inline-flex items-center gap-2 bg-forest px-8 py-3.5 text-sm uppercase tracking-[0.15em] text-cream transition-all hover:bg-forest-light">
                          Reserve My Ritual
                          <ArrowRight size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setCreateStep(0);
                            setSelections({ intention: "", scentFamily: "", medium: "" });
                          }}
                          className="text-sm uppercase tracking-[0.15em] text-forest transition-colors hover:text-forest-light"
                        >
                          Start Over
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
