"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Accessibility, BarChart3 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function AboutPage() {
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
            Who We Are
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            Named for the goddess
            <br />
            of <em className="text-spring-light">memory</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg font-serif text-2xl italic leading-relaxed text-cream/80"
          >
            &ldquo;Being human is always in style&rdquo;
          </motion.p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="bg-cream py-24 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mx-auto max-w-3xl px-6"
        >
          <motion.h2
            variants={fadeUp}
            className="text-base uppercase tracking-[0.3em] text-moss"
          >
            Our Story
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 font-serif text-3xl leading-snug text-earth md:text-4xl"
          >
            Desensitized. Disconnected. Alienated.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 space-y-6 text-lg leading-relaxed text-weathered">
            <p>
              Society is more connected than ever, yet we&apos;re rapidly
              speeding through life. Quick to shop, quick to perform for
              others, all while the trends soon pass the following day.
            </p>
            <p>
              MNEMOSYNE is a brand designed to be as timeless as the human
              experience itself and incorporate scent back into mindful
              memories. Our brand focuses on tools to create self-guided scent
              rituals fit for everyone&apos;s unique story of life.
            </p>
            <p>
              It&apos;s no wonder that scent is the least valued among the five
              senses when we live in a world that moves too abruptly for us to
              smell the roses. With MNEMOSYNE, we turn the cool, gaudy
              approach of fragrance into something warmly elevated, worth
              remembering &amp; sharing with all.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* What We Provide */}
      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-base uppercase tracking-[0.3em] text-moss"
            >
              What We Provide
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 font-serif text-3xl text-earth md:text-5xl"
            >
              Innovative scent mediums
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-lg text-weathered"
            >
              Our variety of scent mediums lets people create their own scent
              story, with high to low concentrated products, beautiful on their
              own or layerable with other mediums.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-8 md:grid-cols-2"
          >
            {/* Products Column */}
            <motion.div variants={fadeUp} className="space-y-8">
              <div className="rounded-sm bg-cream p-8">
                <h3 className="font-serif text-2xl text-earth">Scent Elixir</h3>
                <p className="mt-3 text-base leading-relaxed text-weathered">
                  Spray perfumes with recyclable glass bottles. Flat top,
                  horizontal design for large surface area pressing.
                </p>
              </div>
              <div className="rounded-sm bg-cream p-8">
                <h3 className="font-serif text-2xl text-earth">
                  Scent Palettes
                </h3>
                <p className="mt-3 text-base leading-relaxed text-weathered">
                  Interchangeable on-the-go balm cartridges. Push to open,
                  push to close compact with semi-circle magnet.
                </p>
              </div>
              <div className="rounded-sm bg-cream p-8">
                <h3 className="font-serif text-2xl text-earth">Scent Beads</h3>
                <p className="mt-3 text-base leading-relaxed text-weathered">
                  Dusting powder, shimmering or matte, to add a final touch to
                  the scent. Push to open, push to close compact with
                  semi-circle brush.
                </p>
              </div>
            </motion.div>

            {/* App Column */}
            <motion.div variants={fadeUp} className="rounded-sm bg-cream p-8">
              <h3 className="font-serif text-2xl text-earth">
                MNEMOSYNE&apos;s Aroma Studio App
              </h3>
              <p className="mt-3 text-base leading-relaxed text-weathered">
                The MNEMOSYNE app lets people dive further into the fragrance
                experience.
              </p>
              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="font-serif text-lg text-earth underline decoration-moss/30 underline-offset-4">
                    The Library
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-weathered">
                    Provides readings about scientific scent facts or historical
                    knowledge.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-earth underline decoration-moss/30 underline-offset-4">
                    The Discovery Center
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-weathered">
                    Allows people to explore our base fragrances to wear as is
                    or &ldquo;choose their own adventure.&rdquo;
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-earth underline decoration-moss/30 underline-offset-4">
                    The Aroma Studio
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-weathered">
                    Gives people an interactive space to create their own
                    fragrance from our product variety: scent mediums, base
                    fragrances, everything.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-base uppercase tracking-[0.3em] text-moss"
            >
              Why It Matters
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 font-serif text-3xl text-earth md:text-5xl"
            >
              Luxury that includes everyone
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16 grid gap-8 sm:grid-cols-2"
          >
            <motion.div variants={fadeUp} className="rounded-sm bg-mist p-10">
              <Accessibility size={28} className="text-forest" strokeWidth={1.5} />
              <h3 className="mt-4 font-serif text-2xl text-earth">
                Accessible, Luxury Design
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-weathered">
                <p>
                  Luxe accessibility is often ignored, leaving out an untapped
                  market demographic of those who want to create an elevated
                  scent but may have motor or sensory barriers to the
                  &ldquo;standard&rdquo; perfume bottle and liquid.
                </p>
                <p>
                  An optional grip can be attached to the bottom of bottles,
                  compacts, and scent beads at no extra cost.
                </p>
                <p>
                  Our scent mediums create a variety of ways for people to
                  participate with the brand.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-sm bg-mist p-10">
              <Leaf size={28} className="text-forest" strokeWidth={1.5} />
              <h3 className="mt-4 font-serif text-2xl text-earth">
                Sustainability
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-weathered">
                <p>
                  MNEMOSYNE would partner with Zwiesel Glas to use their Tritan
                  glass to create packaging with a break-resistant, 100%
                  recyclable material. Stainless steel would be used for
                  compacts as it&apos;s also 100% recyclable.
                </p>
                <p>
                  Plus, our scent palettes would allow for individual cartridge
                  changes instead of purchasing a new palette for more notes.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* KPIs */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="mt-16"
          >
            <motion.div variants={fadeUp} className="rounded-sm bg-forest p-10">
              <div className="flex items-center gap-3">
                <BarChart3 size={24} className="text-spring-light" strokeWidth={1.5} />
                <h3 className="text-sm uppercase tracking-[0.2em] text-cream/50 whitespace-pre-line">
                  Key Performance Indicators
                  {"\n"}Year One
                </h3>
              </div>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-4xl text-cream">25K</p>
                  <p className="mt-2 text-sm text-cream/60">
                    Instagram followers after 1 year
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-cream">$250K</p>
                  <p className="mt-2 text-sm text-cream/60">
                    In sales after 1 year
                  </p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-cream">5K</p>
                  <p className="mt-2 text-sm text-cream/60">
                    App downloads after 1 year
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
