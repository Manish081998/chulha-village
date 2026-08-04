"use client";

import { useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent } from "react";
import {
  LazyMotion,
  domAnimation,
  m,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Phone } from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/icons/social-icons";

const EASE = [0.16, 1, 0.3, 1] as const;
const MAX_TILT_DEG = 8;

const GITHUB_URL = "https://github.com/ManishVlogs";
const LINKEDIN_URL = "https://www.linkedin.com/in/manish-gupta-2579071b8";
const INSTAGRAM_URL = "https://instagram.com/dgodofmind";

// Split so the digits never sit in the initial HTML as one scrapeable
// string — they're only joined once the visitor explicitly asks to see them.
const PHONE_PARTS = ["+91", "70454", "08987"];

const LINK_CLASS =
  "inline-grid grid-flow-col items-center rounded-full p-1.5 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const LABEL_TRACK_CLASS =
  "grid grid-cols-[0fr] overflow-hidden transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr] group-focus-within:grid-cols-[1fr] group-data-[expanded=true]:grid-cols-[1fr]";

const LABEL_TEXT_CLASS =
  "min-w-0 overflow-hidden whitespace-nowrap pl-0 text-[11px] transition-[padding] duration-300 group-hover:pl-1 group-focus-within:pl-1 group-data-[expanded=true]:pl-1";

function StampLink({
  href,
  label,
  icon: Icon,
  variants,
}: {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  variants: Variants;
}) {
  return (
    <m.a
      variants={variants}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={LINK_CLASS}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className={LABEL_TRACK_CLASS}>
        <span className={LABEL_TEXT_CLASS}>{label}</span>
      </span>
    </m.a>
  );
}

function ContactStamp({ variants }: { variants: Variants }) {
  const [revealed, setRevealed] = useState(false);

  if (revealed) {
    const number = PHONE_PARTS.join("");
    return (
      <m.a
        variants={variants}
        href={`tel:${number}`}
        aria-label="Call Manish Gupta"
        className={LINK_CLASS}
      >
        <Phone className="h-3.5 w-3.5 shrink-0" />
        <span className={LABEL_TRACK_CLASS}>
          <span className={LABEL_TEXT_CLASS}>Call</span>
        </span>
      </m.a>
    );
  }

  return (
    <m.button
      type="button"
      variants={variants}
      onClick={() => setRevealed(true)}
      aria-label="Reveal phone contact"
      className={LINK_CLASS}
    >
      <Phone className="h-3.5 w-3.5 shrink-0" />
      <span className={LABEL_TRACK_CLASS}>
        <span className={LABEL_TEXT_CLASS}>Contact</span>
      </span>
    </m.button>
  );
}

function SignatureStampInner() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();

  const [expanded, setExpanded] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20 };

  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [MAX_TILT_DEG, -MAX_TILT_DEG]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-MAX_TILT_DEG, MAX_TILT_DEG]),
    springConfig,
  );
  const sheenX = useTransform(pointerX, [-0.5, 0.5], [0, 100]);
  const sheenY = useTransform(pointerY, [-0.5, 0.5], [0, 100]);
  const sheen = useMotionTemplate`radial-gradient(160px circle at ${sheenX}% ${sheenY}%, oklch(1 0 0 / 16%), transparent 70%)`;

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  // `initial` never branches on shouldReduceMotion (it's null on the server
  // and on first client render, so branching it would mismatch SSR output).
  // Only the transition timing reads it — y collapses to an instant snap
  // while opacity still fades, satisfying "keep only a plain fade-in".
  const containerVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        opacity: { duration: 0.5, ease: EASE },
        y: { duration: shouldReduceMotion ? 0 : 0.5, ease: EASE },
      },
    },
  };

  const iconRowVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const iconItemVariants = {
    hidden: { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        opacity: { duration: 0.3, ease: EASE },
        y: { duration: shouldReduceMotion ? 0 : 0.3, ease: EASE },
      },
    },
  };

  return (
    <div ref={wrapperRef} className="mt-16 flex justify-center px-4 pb-6">
      <m.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="w-fit"
      >
        <div
          data-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative isolate flex h-11 items-center rounded-full border border-foreground/10 bg-card/60 shadow-warm-sm backdrop-blur-md"
          style={{ perspective: 800 }}
        >
          <m.div
            style={
              shouldReduceMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="relative flex h-full items-center gap-2 rounded-full px-3"
          >
            {!shouldReduceMotion && (
              <m.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ backgroundImage: sheen }}
              />
            )}

            <div
              className="signature-monogram relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-gradient-to-br from-primary/40 to-accent/40 text-[10px] font-heading font-semibold text-foreground"
              aria-hidden="true"
            >
              MG
            </div>

            <span className="whitespace-nowrap text-[11px] font-medium text-foreground/80">
              Crafted by <span className="text-foreground">Manish Gupta</span>
            </span>

            <m.div
              variants={iconRowVariants}
              className="flex items-center gap-0.5"
            >
              <StampLink
                href={GITHUB_URL}
                label="GitHub"
                icon={GithubIcon}
                variants={iconItemVariants}
              />
              <StampLink
                href={LINKEDIN_URL}
                label="LinkedIn"
                icon={LinkedinIcon}
                variants={iconItemVariants}
              />
              <StampLink
                href={INSTAGRAM_URL}
                label="Instagram"
                icon={InstagramIcon}
                variants={iconItemVariants}
              />
              <ContactStamp variants={iconItemVariants} />
            </m.div>
          </m.div>
        </div>
      </m.div>
    </div>
  );
}

export function SignatureStamp() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SignatureStampInner />
    </LazyMotion>
  );
}
