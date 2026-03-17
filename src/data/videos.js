const lessons = {
  6: [
    {
      slug: "intro-to-fractions",
      title: "Бутархайн тухай ойлголт",
      description:
        "Бутархайн үндсэн ойлголтуудыг сурцгаая - бутархай гэж юу болох, хэрхэн унших, яагаад амьдралд хэрэгтэй талаар.",
      videoUrl: "https://www.youtube.com/watch?v=n0FZhQ_GkKw",
    },
    {
      slug: "basic-geometry",
      title: "Геометрийн үндэс: Дүрс ба өнцөг",
      description:
        "Янз бүрийн геометрийн дүрсүүдийг судалж, өнцгийн талаар суралцан, геометр бидний эргэн тойронд хэрхэн байдгийг олж мэдээрэй.",
      videoUrl: "https://www.youtube.com/watch?v=mLeNaZcy-hE",
    },
    {
      slug: "understanding-ratios",
      title: "Харьцааг ойлгох нь",
      description:
        "Харьцааны тухай хөгжилтэй бөгөөд хялбар танилцуулга — тоо хэмжээг хэрхэн харьцуулах, харьцааны бодлогуудыг алхам алхмаар хэрхэн бодох талаар суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=RQ2nYUBVvqI",
    },
  ],
  7: [
    {
      slug: "intro-to-algebra",
      title: "Алгебрын үндэс",
      description:
        "Алгебрын аяллаа эхлүүлээрэй! Хувьсагч, илэрхийлэл, энгийн тэгшитгэлийг ойлгомжтой бөгөөд хөгжилтэй байдлаар ойлгоорой.",
      videoUrl: "https://www.youtube.com/watch?v=NybHckSEQBI",
    },
    {
      slug: "proportions-and-percentages",
      title: "Пропорц ба хувь",
      description:
        "Пропорц болон хувийг эзэмшээрэй — математикийн хичээл болон бодит амьдрал дээрх асуудлыг шийдвэрлэхэд зайлшгүй шаардлагатай ур чадварууд.",
      videoUrl: "https://www.youtube.com/watch?v=rR95Cbcjzus",
    },
    {
      slug: "water-cycle",
      title: "Усны эргэлтийг тайлбарлах нь",
      description:
        "Энэхүү шинжлэх ухааны хэлбэртэй хичээлээр ууршилт, конденсаци, хур тунадас гэх мэт усны дуслын аяллыг дагаарай.",
      videoUrl: "https://www.youtube.com/watch?v=al-do-HGuIk",
    },
  ],
  8: [
    {
      slug: "linear-equations",
      title: "Шугаман тэгшитгэл ба график",
      description:
        "Шугаман тэгшитгэлийг хэрхэн бодож, график зурах талаар суралц. Налуу буюу өнцгийн коэффициент, y-тэнхлэгтэй огтлолцох цэг болон юу графикийг шулуун болгодог талаар ойлгоорой.",
      videoUrl: "https://www.youtube.com/watch?v=MXV65i9g1Xg",
    },
    {
      slug: "pythagorean-theorem",
      title: "Пифагорын теоремын үндэс",
      description:
        "Математикийн хамгийн алдартай теоремуудын нэгийг олж мэдээрэй! Тэгш өнцөгт гурвалжны мэдэгдэхгүй байгаа талыг хэрхэн олох талаар суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=uthjpYKD7Ng",
    },
    {
      slug: "atoms-periodic-table",
      title: "Атом ба үелэх систем",
      description:
        "Химийн шинжлэх ухааны үндэс рүү шумбаарай — атомын бүтэц, химийн элементүүд болон үелэх систем хэрхэн зохион байгуулагдсан талаар суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=5lVMraZGenM",
    },
  ],
  9: [
    {
      slug: "quadratic-equations",
      title: "Квадрат тэгшитгэлийг хялбарчлах нь",
      description:
        "Квадрат тэгшитгэлийг өөртөө итгэлтэйгээр бодоорой — үржигдэхүүнд задлах, квадрат тэгшитгэлийн томьёо болон парабол зурах талаар суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=IlNAJl36-10",
    },
    {
      slug: "intro-to-biology-cells",
      title: "Биологийн үндэс: Эс",
      description:
        "Амьдралын үндсэн нэгжийг судал. Эсийн бүтэц, органелл болон ургамал, амьтны эсийн ялгааны талаар суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=URUJD5NEXC8",
    },
    {
      slug: "newtons-laws",
      title: "Ньютоны хөдөлгөөний хуулиуд",
      description:
        "Хөдөлгөөнийг зохицуулдаг гурван хуулийг ойлгох — инерцээс эхлээд үйлдэл-эсрэг үйлдэл хүртэл, бодит амьдрал дээрх жишээнүүдээр тайлбарласан болно.",
      videoUrl: "https://www.youtube.com/watch?v=kKKM8Y-u7ds",
    },
  ],
  10: [
    {
      slug: "trigonometry",
      title: "Тригонометр: Синус, Косинус, Тангенс",
      description:
        "Тригонометрийн харьцааны хялбар танилцуулга — синус, косинус, тангенс нь гурвалжныг хэмжихэд хэрхэн тусалдаг болохыг суралцаарай.",
      videoUrl: "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
    },
    {
      slug: "chemical-reactions",
      title: "Химийн урвал ба тэгшитгэл",
      description:
        "Химийн урвал хэрхэн явагддаг, тэгшитгэлийг хэрхэн тэнцвэржүүлэх, мөн урвалын янз бүрийн төрлүүдийн талаар ойлгоорой.",
      videoUrl: "https://www.youtube.com/watch?v=eNsVaUCzvLA",
    },
    {
      slug: "basics-of-statistics",
      title: "Статистикийн үндэс",
      description:
        "Дундаж, медиан, моод болон далайцыг сурцгаая. Өгөгдөлд дүн шинжилгээ хийх, тайлбарлах бат бөх суурийг бий болго.",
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
