const projects = [
  {
    title: "ECG Multi-Model Classification on PTB-XL",
    type: "Дипломный проект · командная работа",
    description:
      "Сравнительное исследование моделей глубокого обучения для мульти-лейбл классификации 12-канальных ЭКГ (5 диагностических классов PTB-XL). В команде сравнивали CNN, InceptionTime, Channel Attention, LeadWise GNN и RetNet по единому протоколу и общему скрипту оценки. Мой вклад: ResNet1D baseline и LeadWise GNN — граф-модель, учитывающая связи между отведениями ЭКГ и дающая интерпретацию через веса внимания. Также в репозитории есть Flask-демо для загрузки ЭКГ и сравнения предсказаний.",
    results:
      "macro AUROC моделей находится в диапазоне 0.907–0.914; у LeadWise GNN macro AUROC 0.9086 и macro F1 0.7100.",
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
      "Databricks",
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
    description: "освоил Next.js, Git-процесс и деплой, чтобы сделать эту страницу.",
  },
  {
    title: "Довожу до результата",
    description: "от обучения моделей до рабочего демо.",
  },
  {
    title: "Дружу с AI",
    description: "использую AI-инструменты каждый день и всегда проверяю результат сам.",
  },
];

const learningGoals = [
  "Выпускать продуктовые функции на Next.js в продакшен",
  "Работать с Claude Code в реальном рабочем процессе",
  "Проходить code review и писать чистый код",
  "Расти в сторону AI Product Engineer",
];

const cardClass =
  "rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-slate-900 sm:p-8";
const tagClass =
  "rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-sm text-slate-300";

export default function Home() {
  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/80">
        <nav
          aria-label="Основная навигация"
          className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 py-5 text-sm text-slate-300 sm:justify-end sm:px-8"
        >
          <a className="transition hover:text-indigo-400" href="#about">
            О себе
          </a>
          <a className="transition hover:text-indigo-400" href="#projects">
            Проекты
          </a>
          <a className="transition hover:text-indigo-400" href="#skills">
            Навыки
          </a>
          <a className="transition hover:text-indigo-400" href="#contact">
            Контакты
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-5 sm:px-8">
        <section
          aria-labelledby="hero-title"
          className="flex min-h-[min(760px,calc(100vh-65px))] flex-col justify-center py-20 sm:py-28"
        >
          <p className="mb-6 text-sm font-medium tracking-wide text-indigo-400 sm:text-base">
            Выпускник 2026 · Big Data Analysis · AITU
          </p>
          <h1
            id="hero-title"
            className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-100 sm:text-6xl"
          >
            Динмухаммед Ануарбек
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-200 sm:text-2xl sm:leading-9">
            Начинающий AI / data-инженер, который учится быстро и доводит работу
            до результата
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400 sm:text-lg sm:leading-8">
            Только начинаю профессиональный путь и хочу расти в создании реальных
            AI-продуктов. С университета практикую ML и deep learning и активно
            работаю с AI-инструментами в разработке.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-indigo-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-indigo-300"
              href="https://github.com/dimash-dot"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-100 transition hover:border-indigo-400 hover:text-indigo-300"
              href="mailto:anuarbek.dimash@gmail.com"
            >
              Написать мне
            </a>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="scroll-mt-8 border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="about-title" className="mb-6 text-2xl font-semibold sm:text-3xl">
            О себе
          </h2>
          <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            В этом году я окончил AITU по направлению Big Data Analysis. За время
            учёбы я работал с Python, SQL и Power BI, обучал нейросети для
            классификации ЭКГ и собирал данные с сайтов для анализа. Мне нравится
            превращать модели и данные в работающие инструменты: например, в
            демо, где можно загрузить сигнал и сравнить предсказания разных
            моделей. Я постоянно использую AI-инструменты, чтобы учиться и писать
            код быстрее, и проверяю результат сам. Сейчас ищу команду, где смогу
            выпускать реальные функции, получать обратную связь и расти.
          </p>
        </section>

        <section
          id="projects"
          aria-labelledby="projects-title"
          className="scroll-mt-8 border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="projects-title" className="mb-8 text-2xl font-semibold sm:text-3xl">
            Проекты
          </h2>
          <div className="grid gap-5">
            {projects.map((project) => (
              <article className={cardClass} key={project.title}>
                <p className="text-sm font-medium text-indigo-400">
                  {project.type}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-100 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-300">
                  {project.description}
                </p>
                {project.results && (
                  <p className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm leading-6 text-slate-400">
                    {project.results}
                  </p>
                )}
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Технологии">
                  {project.tags.map((tag) => (
                    <li className={tagClass} key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  className="mt-6 inline-flex font-medium text-indigo-400 transition hover:text-indigo-300"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Открыть на GitHub
                  <span className="ml-2" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-title"
          className="scroll-mt-8 border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="skills-title" className="mb-8 text-2xl font-semibold sm:text-3xl">
            Навыки
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {skillGroups.map((group) => (
              <article className={cardClass} key={group.title}>
                <h3 className="mb-5 text-lg font-medium text-slate-100">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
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
          aria-labelledby="strengths-title"
          className="border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="strengths-title" className="mb-8 text-2xl font-semibold sm:text-3xl">
            Почему я
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {strengths.map((strength) => (
              <article className={cardClass} key={strength.title}>
                <h3 className="text-lg font-semibold text-indigo-300">
                  {strength.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">
                  {strength.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="learning-title"
          className="border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="learning-title" className="mb-6 text-2xl font-semibold sm:text-3xl">
            Чему хочу научиться
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {learningGoals.map((goal) => (
              <li
                className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-4 leading-7 text-slate-300"
                key={goal}
              >
                {goal}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-8 border-t border-slate-800 py-16 sm:py-20"
        >
          <h2 id="contact-title" className="mb-6 text-2xl font-semibold sm:text-3xl">
            Контакты
          </h2>
          <address className="not-italic">
            <ul className="grid gap-4 text-slate-300 sm:grid-cols-2">
              <li>
                <a
                  className="transition hover:text-indigo-400"
                  href="mailto:anuarbek.dimash@gmail.com"
                >
                  Email: anuarbek.dimash@gmail.com
                </a>
              </li>
              <li>Телефон: 8 776 826 20 06</li>
              <li>Астана, Казахстан</li>
              <li>
                GitHub:{" "}
                <a
                  className="transition hover:text-indigo-400"
                  href="https://github.com/dimash-dot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://github.com/dimash-dot
                </a>
              </li>
            </ul>
          </address>
        </section>
      </main>

      <footer className="border-t border-slate-800 px-5 py-6 text-center text-sm text-slate-500">
        Сделано на Next.js и Tailwind CSS с помощью GitHub Copilot.
      </footer>
    </div>
  );
}
