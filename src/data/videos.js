const lessons = {
  6: [
    {
      slug: "intro-to-fractions",
      title: "Introduction to Fractions",
      description:
        "Learn the basics of fractions — what they are, how to read them, and why they matter in everyday life.",
      videoUrl: "https://www.youtube.com/watch?v=n0FZhQ_GkKw",
    },
    {
      slug: "basic-geometry",
      title: "Basic Geometry: Shapes & Angles",
      description:
        "Explore different geometric shapes, learn about angles, and discover how geometry is all around us.",
      videoUrl: "https://www.youtube.com/watch?v=mLeNaZcy-hE",
    },
    {
      slug: "understanding-ratios",
      title: "Understanding Ratios",
      description:
        "A fun and easy introduction to ratios — learn how to compare quantities and solve ratio problems step by step.",
      videoUrl: "https://www.youtube.com/watch?v=RQ2nYUBVvqI",
    },
  ],
  7: [
    {
      slug: "intro-to-algebra",
      title: "Intro to Algebra",
      description:
        "Start your algebra journey! Understand variables, expressions, and simple equations in a clear and fun way.",
      videoUrl: "https://www.youtube.com/watch?v=NybHckSEQBI",
    },
    {
      slug: "proportions-and-percentages",
      title: "Proportions and Percentages",
      description:
        "Master proportions and percentages — essential skills for math class and real-world problem solving.",
      videoUrl: "https://www.youtube.com/watch?v=rR95Cbcjzus",
    },
    {
      slug: "water-cycle",
      title: "The Water Cycle Explained",
      description:
        "Follow a drop of water through evaporation, condensation, and precipitation in this animated science lesson.",
      videoUrl: "https://www.youtube.com/watch?v=al-do-HGuIk",
    },
  ],
  8: [
    {
      slug: "linear-equations",
      title: "Linear Equations & Graphs",
      description:
        "Learn how to solve and graph linear equations. Understand slope, y-intercept, and what makes a line straight.",
      videoUrl: "https://www.youtube.com/watch?v=MXV65i9g1Xg",
    },
    {
      slug: "pythagorean-theorem",
      title: "Introduction to the Pythagorean Theorem",
      description:
        "Discover one of the most famous theorems in math! Learn how to find the missing side of a right triangle.",
      videoUrl: "https://www.youtube.com/watch?v=uthjpYKD7Ng",
    },
    {
      slug: "atoms-periodic-table",
      title: "Atoms and the Periodic Table",
      description:
        "Dive into chemistry basics — learn about atomic structure, elements, and how the periodic table is organized.",
      videoUrl: "https://www.youtube.com/watch?v=5lVMraZGenM",
    },
  ],
  9: [
    {
      slug: "quadratic-equations",
      title: "Quadratic Equations Made Easy",
      description:
        "Solve quadratic equations with confidence — learn factoring, the quadratic formula, and graphing parabolas.",
      videoUrl: "https://www.youtube.com/watch?v=IlNAJl36-10",
    },
    {
      slug: "intro-to-biology-cells",
      title: "Introduction to Biology: Cells",
      description:
        "Explore the building blocks of life. Learn about cell structure, organelles, and the difference between plant and animal cells.",
      videoUrl: "https://www.youtube.com/watch?v=URUJD5NEXC8",
    },
    {
      slug: "newtons-laws",
      title: "Newton's Laws of Motion",
      description:
        "Understand the three laws that govern motion — from inertia to action-reaction, explained with real-world examples.",
      videoUrl: "https://www.youtube.com/watch?v=kKKM8Y-u7ds",
    },
  ],
  10: [
    {
      slug: "trigonometry",
      title: "Trigonometry: Sin, Cos, Tan",
      description:
        "An easy introduction to trigonometric ratios — learn how sine, cosine, and tangent help us measure triangles.",
      videoUrl: "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
    },
    {
      slug: "chemical-reactions",
      title: "Chemical Reactions & Equations",
      description:
        "Understand how chemical reactions work, how to balance equations, and the different types of reactions.",
      videoUrl: "https://www.youtube.com/watch?v=eNsVaUCzvLA",
    },
    {
      slug: "basics-of-statistics",
      title: "The Basics of Statistics",
      description:
        "Learn mean, median, mode, and range. Build a strong foundation in data analysis and interpretation.",
      videoUrl: "https://www.youtube.com/watch?v=xxpc-HPKN28",
    },
  ],
};

export default lessons;

/** Helper — find a single lesson by grade + slug */
export function getLesson(grade, slug) {
  const gradeLessons = lessons[grade];
  if (!gradeLessons) return null;
  return gradeLessons.find((l) => l.slug === slug) ?? null;
}
