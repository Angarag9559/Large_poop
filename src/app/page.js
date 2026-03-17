import Link from "next/link";

const grades = [
  {
    grade: 6,
    label: "6-р анги",
    emoji: "🟢",
    color:
      "from-emerald-500/20 to-emerald-700/10 hover:from-emerald-500/30 hover:to-emerald-700/20 border-emerald-500/20",
  },
  {
    grade: 7,
    label: "7-р анги",
    emoji: "🔵",
    color:
      "from-blue-500/20 to-blue-700/10 hover:from-blue-500/30 hover:to-blue-700/20 border-blue-500/20",
  },
  {
    grade: 8,
    label: "8-р анги",
    emoji: "🟣",
    color:
      "from-purple-500/20 to-purple-700/10 hover:from-purple-500/30 hover:to-purple-700/20 border-purple-500/20",
  },
  {
    grade: 9,
    label: "9-р анги",
    emoji: "🟠",
    color:
      "from-orange-500/20 to-orange-700/10 hover:from-orange-500/30 hover:to-orange-700/20 border-orange-500/20",
  },
  {
    grade: 10,
    label: "10-р анги",
    emoji: "🔴",
    color:
      "from-rose-500/20 to-rose-700/10 hover:from-rose-500/30 hover:to-rose-700/20 border-rose-500/20",
  },
];

export default function HomePage() {
  return (
    <section>
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Ангиа сонгоно уу
        </h1>
        <p className="text-muted text-base sm:text-lg max-w-md mx-auto">
          Доорх ангиудаас сонгож, боломжтой хичээлүүдтэй танилцана уу.
        </p>
      </div>

      {/* Grade cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {grades.map(({ grade, label, emoji, color }) => (
          <Link
            key={grade}
            href={`/grade/${grade}`}
            id={`grade-${grade}`}
            className={`group relative flex items-center gap-4 rounded-2xl border bg-gradient-to-br ${color} p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-black/20`}
          >
            <span className="text-4xl">{emoji}</span>
            <div>
              <h2 className="text-lg font-semibold text-white group-hover:text-white/90 transition-colors">
                {label}
              </h2>
              <p className="text-sm text-muted">Хичээлүүдийг үзэх →</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
