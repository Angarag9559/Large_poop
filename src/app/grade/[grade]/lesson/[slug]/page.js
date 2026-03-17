import Link from "next/link";
import { notFound } from "next/navigation";
import lessons, { getLesson } from "@/data/videos";

const VALID_GRADES = [6, 7, 8, 9, 10];

// Pre-render every grade + lesson combination
export function generateStaticParams() {
  const params = [];
  for (const grade of VALID_GRADES) {
    for (const lesson of lessons[grade]) {
      params.push({ grade: String(grade), slug: lesson.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { grade, slug } = await params;
  const lesson = getLesson(Number(grade), slug);
  if (!lesson) return {};
  return {
    title: `${lesson.title} — ${grade}th Grade — EduWatch`,
    description: lesson.description,
  };
}

export default async function LessonPage({ params }) {
  const { grade, slug } = await params;
  const g = Number(grade);
  const lesson = getLesson(g, slug);

  if (!lesson) notFound();

  return (
    <section className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <Link
        href={`/grade/${g}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white transition-colors mb-6"
      >
        ← Back to {g}th Grade lessons
      </Link>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
        {lesson.title}
      </h1>

      {/* Embedded YouTube video */}
      <div className="video-embed-wrapper mb-6">
        <iframe
          src={`https://www.youtube.com/embed/${lesson.videoUrl.split("v=")[1].split("&")[0]}`}
          title={lesson.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Description */}
      <div className="rounded-2xl border border-white/5 bg-surface p-5 sm:p-6">
        <h2 className="text-sm font-medium text-muted uppercase tracking-wide mb-2">
          About this lesson
        </h2>
        <p className="text-base text-foreground/90 leading-relaxed">
          {lesson.description}
        </p>
      </div>
    </section>
  );
}
