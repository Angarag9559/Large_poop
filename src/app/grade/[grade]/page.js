import Link from "next/link";
import { notFound } from "next/navigation";
import lessons from "@/data/videos";

const VALID_GRADES = [6, 7, 8, 9, 10];

export function generateStaticParams() {
  return VALID_GRADES.map((g) => ({ grade: String(g) }));
}

export async function generateMetadata({ params }) {
  const { grade } = await params;
  const g = Number(grade);
  if (!VALID_GRADES.includes(g)) return {};
  return {
    title: `${g}th Grade Lessons — EduWatch`,
    description: `Browse free lessons curated for ${g}th grade students.`,
  };
}

export default async function GradePage({ params }) {
  const { grade } = await params;
  const g = Number(grade);

  if (!VALID_GRADES.includes(g)) notFound();

  const gradeLessons = lessons[g] ?? [];

  return (
    <section>
      {/* Breadcrumb */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white transition-colors mb-6"
      >
        ← Back to grades
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
        {g}th Grade Lessons
      </h1>
      <p className="text-muted mb-8">
        {gradeLessons.length} lesson{gradeLessons.length !== 1 && "s"} available
        — tap a lesson to watch the video.
      </p>

      {/* Lesson cards — title only */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {gradeLessons.map((lesson) => (
          <Link
            key={lesson.slug}
            href={`/grade/${g}/lesson/${lesson.slug}`}
            id={`lesson-${lesson.slug}`}
            className="group rounded-2xl border border-white/5 bg-surface p-5 sm:p-6 transition-all duration-200 hover:bg-surface-light hover:border-primary/30 hover:shadow-md hover:shadow-black/10"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-primary-light transition-colors">
                {lesson.title}
              </h2>
              <span className="shrink-0 text-muted group-hover:text-primary-light transition-colors text-lg">
                ▶
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
