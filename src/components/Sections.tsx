import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}
import {
  Baby,
  Brain,
  ClipboardCheck,
  FlaskConical,
  Flower2,
  HandHeart,
  HeartPulse,
  Home,
  ShieldCheck,
  Sparkles,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import { INSURANCE_IMAGE, PROVIDERS, SERVICES, type Provider } from "../data";

/* ---------------- About ---------------- */

const ABOUT_POINTS = [
  "Clear guidance at every step",
  "Care plans shaped around your life",
  "Support for every age and stage",
  "A team that knows you by name",
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <section id="about" className="bg-background px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-4xl font-medium tracking-[-.04em] sm:text-6xl">
          Comprehensive coverage options
        </h2>
        <p className="about-subtitle mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
          More energy. More clarity. More confidence in your care. We help you
          build a healthier life around what matters to you.
        </p>

        <div
          ref={ref}
          className="mt-14 overflow-hidden rounded-[24px] text-left lg:grid lg:min-h-[328px] lg:grid-cols-2"
        >
          <div className="relative z-10 bg-card p-8 sm:p-12">
            <p className="text-xl">Care that starts by listening.</p>
            <p className="mt-8 leading-relaxed text-muted-foreground">
              Verdant Path Medical Clinic provides thoughtful,
              relationship-based care for every generation. We take time to
              understand your concerns, explain your options clearly, and
              create practical care plans that support your health through
              every stage of life.
            </p>
          </div>

          <motion.div
            data-reveal-panel
            initial={{ x: isDesktop ? "-100%" : "0%" }}
            whileInView={{ x: "0%" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: isDesktop ? "0%" : y }}
            className="rounded-b-[24px] bg-accent p-8 sm:p-12 lg:rounded-b-none lg:rounded-r-[24px]"
          >
            <ul className="grid h-full grid-cols-2 content-center gap-x-4 gap-y-6 lg:gap-x-8 lg:gap-y-8">
              {ABOUT_POINTS.map((point, i) => (
                <li key={point} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[50%] bg-primary text-xs font-semibold text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */

const SERVICE_ICONS: LucideIcon[] = [
  HeartPulse,
  Home,
  Baby,
  Flower2,
  ClipboardCheck,
  Syringe,
  Brain,
  FlaskConical,
];

const CARD_OFFSETS = [
  "[--card-x:0px] [--card-y:20px] lg:z-40",
  "[--card-x:0px] [--card-y:20px] lg:[--card-x:calc(-100%_-_16px)] lg:[--card-y:0px] lg:z-30",
  "[--card-x:0px] [--card-y:20px] lg:[--card-x:calc(-200%_-_32px)] lg:[--card-y:0px] lg:z-20",
  "[--card-x:0px] [--card-y:20px] lg:[--card-x:calc(-300%_-_48px)] lg:[--card-y:0px] lg:z-10",
];

function Heartbeat() {
  return (
    <div
      data-heartbeat-timeline
      className="h-8 w-16 overflow-hidden text-primary"
      aria-label="Live heartbeat line"
    >
      <motion.div
        data-heartbeat-track
        className="h-full w-24"
        animate={{ x: [-32, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="0 0 96 32"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0 16 H8 L11 11 L15 23 L19 6 L24 16 H32 H40 L43 11 L47 23 L51 6 L56 16 H64 H72 L75 11 L79 23 L83 6 L88 16 H96"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-service-top via-service-middle to-service-bottom px-8 py-24 text-foreground sm:px-12 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto flex w-fit flex-col items-center gap-2 text-primary">
          <Heartbeat />
          <p className="section-subtitle text-center">It’s okay to want more</p>
        </div>

        <h2 className="mx-auto mt-8 max-w-5xl text-center text-5xl font-medium leading-[1.02] tracking-[-.04em] sm:text-7xl">
          Because your health deserves care built around real life.
        </h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.slice(0, 8).map((service, i) => {
            const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
            return (
              <motion.article
                key={service.id}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: "var(--card-x)",
                    y: "var(--card-y)",
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className={`${CARD_OFFSETS[i % 4]} relative min-h-[220px] rounded-[24px] bg-hero-foreground p-6 text-primary`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs text-primary/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-medium tracking-[-.03em]">
                  {service.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-primary/80">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- What makes us different ---------------- */

const DIFFERENT_ITEMS = [
  {
    title: "Holistic care",
    text: "We care for the whole person, supporting wellbeing beyond each symptom.",
  },
  {
    title: "Personalized plans",
    text: "Every care plan reflects your goals, daily needs, routines, and the life you lead.",
  },
  {
    title: "Experienced staff",
    text: "A trusted family medicine team offering attentive, compassionate care.",
  },
  {
    title: "Advanced technology",
    text: "Modern tools deliver faster insights, clearer answers, and confident care.",
  },
];

function DifferentItem({
  item,
  index,
  progress,
}: {
  item: (typeof DIFFERENT_ITEMS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * 0.18;
  const end = start + 0.22;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [-40, 0]);

  return (
    <motion.article style={{ opacity, x }}>
      <span className="mt-1 block text-4xl font-medium tracking-[-.04em]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-8 text-lg font-medium">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {item.text}
      </p>
    </motion.article>
  );
}

export function Different() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.3"],
  });

  return (
    <section className="bg-background px-5 py-24 sm:px-8 lg:px-[60px] lg:py-32">
      <div className="mx-auto max-w-7xl lg:max-w-none">
        <p className="text-sm font-semibold">What makes us different</p>
        <div className="mt-5 grid items-end gap-8 lg:grid-cols-4 lg:gap-4">
          <h2 className="max-w-3xl text-5xl font-medium tracking-[-.04em] sm:text-6xl lg:col-span-2">
            <span className="block">
              Care that{" "}
              <span className="block sm:inline">sees the</span>
            </span>
            <span className="block">whole you.</span>
          </h2>
          <p className="section-subtitle leading-relaxed text-foreground lg:col-span-2 lg:col-start-3 lg:max-w-lg lg:self-center">
            Thoughtful, whole-person care designed around your unique needs,
            personal goals, daily routines, and every stage of life.
          </p>
        </div>

        <motion.div
          ref={ref}
          className="mt-12 grid min-h-[220px] gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DIFFERENT_ITEMS.map((item, i) => (
            <DifferentItem key={item.title} item={item} index={i} progress={scrollYProgress} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Insurance ---------------- */

const INSURERS: { name: string; Icon: LucideIcon }[] = [
  { name: "Nordvik Mutual", Icon: ShieldCheck },
  { name: "Everwell", Icon: HeartPulse },
  { name: "Kindred Care", Icon: HandHeart },
  { name: "Luma Health", Icon: Sparkles },
];

export function Insurance() {
  const isDesktop = useIsDesktop();
  return (
    <section id="insurance" className="bg-accent px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          className="grid overflow-hidden rounded-[28px] lg:grid-cols-2"
        >
          <div className="relative z-20 min-h-[420px]">
            <img
              src={INSURANCE_IMAGE}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <motion.div
            initial={
              isDesktop
                ? { x: "-100%", opacity: 1 }
                : { y: "-100%", opacity: 1 }
            }
            whileInView={{ x: "0%", y: "0%", opacity: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 rounded-b-[28px] bg-card p-8 sm:p-14 lg:rounded-b-none lg:rounded-r-[28px]"
          >
            <p className="text-sm font-semibold">Insurance &amp; wellbeing</p>
            <h2 className="mt-6 text-5xl font-medium tracking-[-.04em] sm:text-6xl">
              Yes, we accept insurance.
            </h2>
            <p className="section-subtitle mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Coverage should make thoughtful care feel simpler. We’ll help
              confirm your benefits and explain your options clearly.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {INSURERS.map(({ name, Icon }, i) => (
                <motion.div
                  key={name}
                  custom={i}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: (custom: number) => ({
                      opacity: 1,
                      y: 0,
                      transition: { delay: 0.65 + custom * 0.14, duration: 0.45 },
                    }),
                  }}
                  className="flex items-center gap-4 text-sm font-semibold"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[50%] bg-primary text-primary-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  {name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Team ---------------- */

function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className="grid aspect-[5/8] grid-rows-[2fr_1fr] overflow-hidden rounded-[24px] bg-accent"
    >
      <div className="h-full overflow-hidden">
        <img
          src={provider.headshotUrl}
          alt={provider.name}
          loading="lazy"
          className={`h-full w-full object-cover ${
            provider.providerId === "PRV-02"
              ? "origin-top scale-110"
              : ""
          }`}
        />
      </div>
      <motion.div
        variants={{
          hidden: { y: "100%" },
          visible: {
            y: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        className="flex flex-col bg-provider-panel p-5 md:p-3 lg:p-5"
      >
        <blockquote className="text-sm leading-relaxed md:text-xs lg:text-sm">
          “{provider.quote}”
        </blockquote>
        <h3 className="mt-auto pt-5 font-semibold md:pt-3 lg:pt-5">
          {provider.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground md:text-xs lg:text-sm">
          {provider.specialty}
        </p>
      </motion.div>
    </motion.article>
  );
}

export function Team() {
  return (
    <section
      id="providers"
      className="bg-gradient-to-b from-service-top via-service-middle to-service-bottom px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold">Our team</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2 md:items-end lg:grid-cols-3">
          <h2 className="max-w-3xl text-5xl font-medium tracking-[-.04em] sm:text-6xl lg:col-span-2">
            The people behind your care.
          </h2>
          <p className="section-subtitle leading-relaxed text-foreground">
            Experienced clinicians who lead with attention, clarity, and
            humanity.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROVIDERS.slice(0, 3).map((p) => (
            <ProviderCard key={p.id} provider={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
