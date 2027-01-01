import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const QA_ITEMS = [
  {
    q: 'Who is Lokesh Pandey?',
    a: 'Lokesh Pandey is a frontend and web developer, freelancer, and Bachelor of Computer Applications (BCA) student at MIET Kumaon, Kumaun University, from Lalkuan, Nainital, Uttarakhand, India.',
  },
  {
    q: 'What does Lokesh Pandey do?',
    a: 'He focuses on frontend development, responsive web design, and practical software projects. Alongside his degree, he is currently working on a freelance project and building web and Android applications.',
  },
  {
    q: 'What technologies does Lokesh Pandey work with?',
    a: 'His skills include HTML5, CSS3, JavaScript, TypeScript, React.js, Tailwind CSS, Python, Java, C, C++, MySQL, MongoDB, Node.js, Express.js, Kotlin, Jetpack Compose, Git, and GitHub.',
  },
  {
    q: 'What projects has Lokesh Pandey built?',
    a: 'His verified projects include Fido Collections (clothing & ethnic fashion e-commerce platform), Code Inspection / CodeLens Teacher (interactive code learning tool), RRB NTPC CBT-1 Preparation App (offline exam prep), Lucky Music (offline scheduled Android music player), CanvasText Studio (browser-based image & PDF text editor), QuizVerses, a private Wedding Invitation Website, and a C-based Student Record Management System.',
  },
  {
    q: "What is Lokesh Pandey's educational background?",
    a: 'He is pursuing a Bachelor of Computer Applications (BCA, 2024–2027) at MIET Kumaon, affiliated with Kumaun University. He completed Intermediate (CBSE, 69.4%) at Atal Utkrisht Govt. Intercollege and High School (UK Board, 79.0%) at N.K.B Public High School.',
  },
  {
    q: "Where can people find Lokesh Pandey's projects?",
    a: 'You can explore his projects directly in the Featured Projects section on this portfolio or inspect his public repositories on GitHub (@lokeshpandey-18). His certifications are uploaded on LinkedIn.',
  },
];

export function BrandOverview() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative border-t border-border bg-canvas py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Quick Facts
            </p>
            <h2
              id="overview-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              A concise, factual summary of Lokesh Pandey’s background, skills, projects, and education.
            </p>
          </div>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent sm:self-auto"
          >
            GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {QA_ITEMS.map((item, idx) => (
            <motion.article
              key={item.q}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="rounded-2xl border border-border bg-surface p-5 shadow-soft"
            >
              <h3 className="font-display text-sm font-bold text-ink">{item.q}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-muted">{item.a}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
