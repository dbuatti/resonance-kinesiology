export interface FAQ {
  question: string;
  answer: string;
}

/** Core questions, shown on both the home page and /book-session. */
export const sessionFaqs: FAQ[] = [
  {
    question: "What is the difference between Kinesiology and FNH?",
    answer:
      "Both Kinesiology and FNH use muscle monitoring as a feedback tool, but they apply it within different frameworks. Kinesiology uses it to identify subconscious stress and emotional blocks, often working with meridians and acupressure. FNH (Functional Neuro Health) uses the same biofeedback principle but interprets responses through a functional neurology lens, specifically assessing neurological pathways, cranial nerves, and primitive reflexes to address physical performance and chronic pain.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "While many people feel a shift after one session, deep neurological repatterning usually happens over 3-5 sessions. I will discuss a plan that suits your specific goals during our first meeting.",
  },
  {
    question: "Do I need to prepare anything?",
    answer:
      "Just yourself! Wear comfortable clothing and ensure you're hydrated. You don't need to have a clear 'problem' to solve. I can work with whatever is present in your system.",
  },
  {
    question: "Is this work suitable for children?",
    answer:
      "Yes, neuro-somatic work is excellent for children, particularly for primitive reflex integration and emotional regulation. Please contact me directly to discuss sessions for minors.",
  },
];

/** The home page list: the core questions plus the more personal ones. */
export const homeFaqs: FAQ[] = [
  ...sessionFaqs,
  { question: "Do I need to know what's wrong?", answer: "No. Most people can't name it, and naming it is part of the work." },
  { question: "Will I have to talk about my family?", answer: "Sometimes it comes up. You set the pace, and you can stop anything." },
  { question: "Can I do this while I'm seeing a therapist or GP?", answer: "Yes, and please do." },
  { question: "What do I wear?", answer: "Something you can move in. Everything stays on." },
  { question: "What if I cry, or shake, or nothing happens?", answer: "All three are normal." },
  {
    question: "What's your cancellation policy?",
    answer:
      "24 hours' notice, please. Inside that window the session is still charged, since that time was held for you. Life happens though, so if something genuine comes up, just message me.",
  },
];
