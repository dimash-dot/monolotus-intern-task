const projects = [
  {
    title: "ECG Multi-Model Classification on PTB-XL",
    type: "Дипломный проект · командная работа",
    description:
      "Сравнительное исследование моделей глубокого обучения для мульти-лейбл классификации 12-канальных ЭКГ (5 диагностических классов PTB-XL). В команде сравнивали CNN, InceptionTime, Channel Attention, LeadWise GNN и RetNet по единому протоколу и общему скрипту оценки. Мой вклад: ResNet1D baseline и LeadWise GNN — граф-модель, учитывающая связи между отведениями ЭКГ и дающая интерпретацию через веса внимания. Также в репозитории есть Flask-демо для загрузки ЭКГ и сравнения предсказаний.",
    tags: ["Python", "PyTorch", "GNN", "CNN", "Attention", "Flask", "Jupyter"],
    href: "https://github.com/dimash-dot/ECG-Multi-Model-Classification-on-PTB-XL",
  },
  {
    title: "Kingfisher Data Analysis",
    type: "Проект по данным",
    description:
      "Проект для сбора (парсинга), загрузки и анализа данных с сайта kingfisher.kz на Python. Показывает полный путь работы с данными: от получения до анализа.",
    tags: ["Python", "Web scraping", "Data analysis"],
    href: "https://github.com/dimash-dot/kingfisher-data-analysis",
  },
];

const skillGroups = [
  {
    title: "Данные и ML",
    skills: [
      "Python",
      "SQL",
      "Power BI",
      "PyTorch",
      "Machine Learning",
      "Deep Learning",
      "GNN",
      "CNN",
    ],
  },
  {
    title: "Инженерия",
    skills: [
      "Git",
      "GitHub",
      "Flask",
      "Jupyter",
      "Databricks (учебный опыт)",
      "Spark (учебный опыт)",
    ],
  },
  {
    title: "Развиваю сейчас",
    skills: ["Next.js", "TypeScript", "Vercel", "AI-assisted разработка"],
  },
];

const strengths = [
  {
    title: "Быстро учусь",
    description: "Осваиваю Next.js, Git-процесс и деплой, чтобы сделать эту страницу.",
  },
  {
    title: "Довожу до результата",
    description: "От обучения моделей до рабочего демо.",
  },
  {
    title: "Дружу с AI",
    description: "Использую AI-инструменты каждый день и всегда проверяю результат сам.",
  },
];

const learningGoals = [
  "Выпускать продуктовые функции на Next.js в продакшен",
  "Работать с Claude Code в реальном рабочем процессе",
  "Проходить code review и писать чистый код",
  "Расти в сторону AI Product Engineer",
];

const linkClass =
  "rounded-lg transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]";
const cardClass =
  "surface-card flex h-full flex-col rounded-2xl p-6 sm:p-8";
const tagClass =
  "rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 font-mono text-xs leading-5 text-slate-300";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="ml-2 size-4"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="M3.5 12.5 12 4m0 0H5m7 0v7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 size-5 shrink-0 text-indigo-300"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="m5 10 3.2 3.2L15.5 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F19]/80 backdrop-blur-xl">
        <nav
          aria-label="Основная навигация"
          className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <a
            className={`${linkClass} text-sm font-semibold tracking-tight text-slate-100`}
            href="#top"
          >
            Dinmukhammed Anuarbek
          </a>
          <div className="grid grid-cols-4 items-center gap-2 text-center text-xs text-slate-400 sm:flex sm:gap-6 sm:text-sm">
            <a className={linkClass} href="#about">
              О себе
            </a>
            <a className={linkClass} href="#projects">
              Проекты
            </a>
            <a className={linkClass} href="#skills">
              Навыки
            </a>
            <a className={linkClass} href="#contact">
              Контакты
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        <section
          id="hero"
          aria-labelledby="hero-title"
          className="hero-backdrop relative grid min-h-[min(780px,calc(100svh-76px))] items-center gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:gap-16"
        >
          <div className="relative z-10 max-w-3xl">
            <p className="mb-6 font-mono text-xs tracking-wide text-indigo-300 sm:text-sm">
              Выпускник 2026 · Big Data Analysis · AITU
            </p>
            <h1
              id="hero-title"
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-tight tracking-tight"
            >
              <span className="text-accent">Dinmukhammed Anuarbek</span>
            </h1>
            <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-slate-200 sm:text-2xl">
              Начинающий AI / data-инженер, который учится быстро и доводит
              работу до результата
            </p>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-400 sm:text-lg">
              Только начинаю профессиональный путь и хочу расти в создании
              реальных AI-продуктов. С университета практикую ML и deep learning
              и активно работаю с AI-инструментами в разработке.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-400 px-5 font-medium text-slate-950 transition-colors hover:bg-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                href="https://github.com/dimash-dot"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-5 font-medium text-slate-100 transition-colors hover:border-indigo-300/60 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                href="mailto:anuarbek.dimash@gmail.com"
              >
                Написать мне
              </a>
            </div>
          </div>

          <aside
            aria-label="Выпускник 2026 · Big Data Analysis · AITU"
            className="relative z-10 mx-auto w-full max-w-md lg:mx-0 lg:ml-auto"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <h2 className="mb-3 text-xl font-semibold text-slate-100">
                Dinmukhammed Anuarbek
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Выпускник 2026
              </p>
              <div className="mt-6 space-y-0">
                <p className="border-t border-white/10 py-5 text-xl font-medium text-slate-100">
                  AITU
                </p>
                <p className="border-t border-white/10 py-5 text-xl font-medium text-slate-100">
                  Big Data Analysis
                </p>
                <p className="border-y border-white/10 py-5 text-xl font-medium text-slate-100">
                  Астана, Казахстан
                </p>
              </div>
            </div>
          </aside>
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="scroll-mt-28 border-t border-white/10 py-16 sm:py-24"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h2
              id="about-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl lg:col-span-4"
            >
              О себе
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-slate-400 sm:text-lg lg:col-span-8">
              В этом году я окончил AITU по направлению Big Data Analysis. За
              время учёбы я работал с Python, SQL и Power BI, обучал нейросети
              для классификации ЭКГ и собирал данные с сайтов для анализа. Мне
              нравится превращать модели и данные в работающие инструменты:
              например, в демо, где можно загрузить сигнал и сравнить
              предсказания разных моделей. Я постоянно использую AI-инструменты,
              чтобы учиться и писать код быстрее, и проверяю результат сам.
              Сейчас ищу команду, где смогу выпускать реальные функции, получать
              обратную связь и расти.
            </p>
          </div>

          <section
            id="strengths"
            aria-labelledby="strengths-title"
            className="mt-16 sm:mt-20"
          >
            <h3
              id="strengths-title"
              className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Почему я
            </h3>
            <div className="grid items-stretch gap-4 md:grid-cols-3">
              {strengths.map((strength) => (
                <article className={cardClass} key={strength.title}>
                  <h4 className="text-lg font-semibold text-indigo-300">
                    {strength.title}
                  </h4>
                  <p className="mt-3 max-w-[42ch] leading-relaxed text-slate-400">
                    {strength.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section
          id="projects"
          aria-labelledby="projects-title"
          className="scroll-mt-28 border-t border-white/10 py-16 sm:py-24"
        >
          <h2
            id="projects-title"
            className="mb-8 text-3xl font-semibold tracking-tight sm:mb-10 sm:text-4xl"
          >
            Проекты
          </h2>
          <div className="grid items-stretch gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article className={cardClass} key={project.title}>
                <div>
                  <p className="inline-flex rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 font-mono text-xs text-indigo-200">
                    {project.type}
                  </p>
                  <h3 className="mt-5 break-words text-xl font-semibold leading-snug tracking-tight text-slate-100 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>
                {project.title === "ECG Multi-Model Classification on PTB-XL" && (
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    <p className="rounded-xl border border-white/10 bg-slate-950/50 p-4 text-sm leading-relaxed text-slate-300">
                      macro AUROC моделей находится в диапазоне 0.907–0.914;
                    </p>
                    <p className="rounded-xl border border-white/10 bg-slate-950/50 p-4 text-sm leading-relaxed text-slate-300">
                      у LeadWise GNN macro AUROC 0.9086 и macro F1 0.7100.
                    </p>
                  </div>
                )}
                <ul
                  aria-label="Технологии"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li className={tagClass} key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  className={`${linkClass} mt-auto inline-flex w-fit items-center pt-8 font-medium text-indigo-300`}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Открыть на GitHub
                  <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-title"
          className="scroll-mt-28 border-t border-white/10 py-16 sm:py-24"
        >
          <h2
            id="skills-title"
            className="mb-8 text-3xl font-semibold tracking-tight sm:mb-10 sm:text-4xl"
          >
            Навыки
          </h2>
          <div className="grid items-stretch gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article className={cardClass} key={group.title}>
                <h3 className="mb-5 text-lg font-semibold text-slate-100">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap content-start gap-2">
                  {group.skills.map((skill) => (
                    <li className={tagClass} key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="learning"
          aria-labelledby="learning-title"
          className="border-t border-white/10 py-16 sm:py-24"
        >
          <h2
            id="learning-title"
            className="mb-8 text-3xl font-semibold tracking-tight sm:mb-10 sm:text-4xl"
          >
            Чему хочу научиться
          </h2>
          <ul className="grid items-stretch gap-4 sm:grid-cols-2">
            {learningGoals.map((goal) => (
              <li
                className="surface-card flex min-h-28 items-start gap-4 rounded-2xl p-5 leading-relaxed text-slate-300 sm:p-6"
                key={goal}
              >
                <CheckIcon />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-28 border-t border-white/10 py-16 sm:py-24"
        >
          <div className="surface-card mx-auto max-w-4xl rounded-2xl px-6 py-10 text-center sm:px-12 sm:py-14">
            <h2
              id="contact-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Контакты
            </h2>
            <address className="mt-8 not-italic">
              <ul className="flex flex-col items-center justify-center gap-x-8 gap-y-4 text-slate-300 sm:flex-row sm:flex-wrap">
                <li>
                  <a
                    className={linkClass}
                    href="mailto:anuarbek.dimash@gmail.com"
                  >
                    Email: anuarbek.dimash@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    className={linkClass}
                    href="https://t.me/D_Nuar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Telegram
                  </a>
                </li>
                <li>Телефон: 8 776 826 20 06</li>
                <li>Астана, Казахстан</li>
                <li>
                  GitHub:{" "}
                  <a
                    className={linkClass}
                    href="https://github.com/dimash-dot"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://github.com/dimash-dot
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-400">
        <p className="mb-2 font-medium text-slate-300">Dinmukhammed Anuarbek</p>
        Сделано на Next.js и Tailwind CSS с помощью GitHub Copilot.
      </footer>
    </div>
  );
}
