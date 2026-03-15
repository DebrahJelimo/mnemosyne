"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Brain, Globe, Heart } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

type Category = "all" | "neuroscience" | "cultural" | "wellness";

const categories: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "All", icon: BookOpen },
  { id: "neuroscience", label: "Neuroscience", icon: Brain },
  { id: "cultural", label: "Cultural History", icon: Globe },
  { id: "wellness", label: "Wellness Guides", icon: Heart },
];

const articles = [
  {
    id: 1,
    category: "neuroscience" as const,
    title: "Why Scent is the Fastest Path to Memory",
    excerpt:
      "The olfactory bulb connects directly to the amygdala and hippocampus\nmaking scent the only sense with an unfiltered route to memory and emotion.",
    readTime: "5 min read",
  },
  {
    id: 2,
    category: "cultural" as const,
    title: "Xiang Dao: The Ancient Chinese Art of Incense",
    excerpt:
      "For over 2,000 years, the Way of Incense has been a practice of healing, meditation, and spiritual connection. Today, a new generation is rediscovering its power.",
    readTime: "8 min read",
  },
  {
    id: 3,
    category: "wellness" as const,
    title: "Building a Morning Scent Ritual",
    excerpt:
      "How to use intentional fragrance as the first tool in your day\nfrom grounding base oils to energizing citrus notes that set your mental tone.",
    readTime: "4 min read",
  },
  {
    id: 4,
    category: "neuroscience" as const,
    title: "How Scent Regulates Your Nervous System",
    excerpt:
      "Research shows specific aromatic compounds can activate the parasympathetic nervous system, reducing cortisol and promoting calm without conscious effort.",
    readTime: "6 min read",
  },
  {
    id: 5,
    category: "cultural" as const,
    title: "Kōdō: The Japanese Way of Listening to Incense",
    excerpt:
      "In Japan, you don't smell incense\nyou listen to it. Kōdō is an art of patience, presence, and deep sensory awareness that predates modern mindfulness by centuries.",
    readTime: "7 min read",
  },
  {
    id: 6,
    category: "wellness" as const,
    title: "Scent and Grief: A Gentle Guide",
    excerpt:
      "Fragrance can be a powerful tool for processing loss. How specific scents can help anchor positive memories and support emotional healing.",
    readTime: "6 min read",
  },
  {
    id: 7,
    category: "cultural" as const,
    title: "Ayurvedic Aromatics: Scent as Medicine",
    excerpt:
      "In Ayurvedic tradition, fragrance has been used for thousands of years to balance doshas, treat ailments, and promote holistic wellbeing.",
    readTime: "7 min read",
  },
  {
    id: 8,
    category: "neuroscience" as const,
    title: "The Science of Scent Layering",
    excerpt:
      "Why wearing multiple fragrance mediums creates a more complex, longer-lasting scent experience\nand how your body chemistry transforms each layer.",
    readTime: "5 min read",
  },
  {
    id: 9,
    category: "wellness" as const,
    title: "Fragrance for Focus: What the Research Says",
    excerpt:
      "Rosemary, peppermint, and vetiver have measurable effects on concentration and cognitive performance. A guide to scent-powered productivity.",
    readTime: "4 min read",
  },
];

export default function LibraryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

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
            The Library
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-serif text-5xl leading-tight text-cream md:text-7xl"
          >
            Knowledge is
            <br />
            <em className="text-spring-light">sensory</em>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-cream/60 whitespace-pre-line"
          >
            Explore the neuroscience, cultural history, and ancient wisdom
            behind scent
            {"\n"}at your own pace, on your own terms.
          </motion.p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm transition-all ${
                  activeCategory === cat.id
                    ? "bg-forest text-cream"
                    : "bg-mist text-weathered hover:bg-mist/80 hover:text-earth"
                }`}
              >
                <cat.icon size={16} />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            key={activeCategory}
          >
            {filtered.map((article) => (
              <motion.article
                key={article.id}
                variants={fadeUp}
                className="group cursor-pointer rounded-sm bg-mist p-8 transition-all duration-500 hover:shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider text-moss">
                    {article.category === "neuroscience"
                      ? "Neuroscience"
                      : article.category === "cultural"
                      ? "Cultural History"
                      : "Wellness Guide"}
                  </span>
                  <span className="text-xs text-stone">·</span>
                  <span className="text-xs text-stone">{article.readTime}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-earth transition-colors group-hover:text-forest">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-weathered whitespace-pre-line">
                  {article.excerpt}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
