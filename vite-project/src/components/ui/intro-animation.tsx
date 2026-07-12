import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, type Easing, type Variants } from "framer-motion";
import image1 from "@/assets/image1.jpg";
import image2 from "@/assets/image2.jpg";
import image3 from "@/assets/image3.jpg";

interface IntroAnimationProps {
  /** Session storage key used to track first-visit state. */
  storageKey?: string;
  /** How long (ms) the intro stays on screen before it dismisses itself. */
  holdDuration?: number;
  /** Called after the intro has fully exited (e.g. auto-timeout or CTA click). */
  onComplete?: () => void;
}

const EASE_OUT_EXPO: Easing = [0.16, 1, 0.3, 1];
const HEADLINE = "Hey, let's get stuff done.";

/** Loose "photo chip" imagery that flies in around the headline. */
const CHIPS = [
  {
    src: image1,
    className: "left-[35%] top-[5%] w-40 sm:w-48 md:w-60",
    restRotate: -6,
    from:  { x: -120, y: 60, rotate: -22 },
  },
  {
    src: image2,
    className: "right-[20%] top-[20%] w-36 sm:w-44 md:w-56",
    restRotate: 8,
    from: { x: 130, y: -50, rotate: 20 },
  },
  {
    src: image3,
    className: "left-[10%] bottom-[20%] w-40 sm:w-48 md:w-60",
    restRotate: -16,
    from:  { x: -110, y: 120, rotate: -16 },

  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
  exit: {
    transition: { staggerChildren: 0.12, staggerDirection: -1 },
  },
};

const wordVariants: Variants = {
  hidden: { y: 60, opacity: 0, filter: "blur(10px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
  exit: {
    y: -30,
    opacity: 0,
    filter: "blur(6px)",
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

const subVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
  exit: { opacity: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
};

const ctaVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 },
  },
  exit: { y: 10, opacity: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
};

/**
 * Full-screen splash intro. A cluster of photo chips drifts in around a
 * large, word-by-word kinetic headline, a focus-line draws itself under the
 * subtext over the full hold duration, then everything sweeps back out and
 * unmounts.
 *
 * A "Get Started" button lets the user skip the hold duration: clicking it
 * cancels the auto-dismiss timer, plays the same exit animation as a normal
 * timeout, and then redirects (or fires a custom callback) once the intro
 * has fully left the screen.
 *
 * Colors are pulled entirely from the app's theme tokens (bg-background,
 * text-foreground, bg-primary, ...) so the intro matches the home page in
 * both light and dark mode with no hardcoded hex values to keep in sync.
 *
 * Only plays once per browser session (via sessionStorage). Returning
 * visitors skip straight past it with no flash of content.
 */
export function IntroAnimation({
  storageKey = "hasVisited",
  holdDuration = 2600,
  onComplete,
}: IntroAnimationProps) {
  const [showIntro, setShowIntro] = useState<boolean>(
    () => typeof window !== "undefined" && !sessionStorage.getItem(storageKey)
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const words = useMemo(() => HEADLINE.split(" "), []);

  useEffect(() => {
    if (!showIntro) return;

    sessionStorage.setItem(storageKey, "true");
    timerRef.current = setTimeout(() => setShowIntro(false), holdDuration);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [showIntro, storageKey, holdDuration]);

  // Skips the remaining hold time and plays the same exit animation the
  // auto-timeout would have played. The Todo homepage is already mounted
  // underneath this overlay, so no navigation is needed — dismissing the
  // intro is the "redirect".
  const handleGetStarted = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setShowIntro(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {showIntro && (
        <motion.div
          key="intro"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background px-6 font-sans"
        >
          {/* ambient glow, tinted with the theme's primary color */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
          />

          {/* photo chips */}
          {CHIPS.map((chip, i) => (
            <motion.div
              key={chip.className}
              variants={{
                hidden: { opacity: 0, ...chip.from },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: chip.restRotate,
                  transition: { duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.1 * i },
                },
                exit: {
                  opacity: 0,
                  x: chip.from.x,
                  y: chip.from.y,
                  transition: { duration: 1.0, ease: EASE_OUT_EXPO },
                },
              }}
              className={`absolute ${chip.className} overflow-hidden rounded-2xl border border-border shadow-2xl`}
            >
              <img
                src={chip.src}
                alt=""
                className="aspect-[4/5] h-full w-full object-cover"
                draggable={false}
              />
            </motion.div>
          ))}

          {/* headline + subtext */}
          <div className="relative z-10 flex max-w-4xl flex-col items-center gap-5 text-center">
            <h1
              className="m-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-bold leading-[1.05] tracking-tight text-foreground"
              style={{ fontSize: "clamp(2.75rem, 8vw, 6.5rem)" }}
            >
              {words.map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              variants={subVariants}
              className="m-0 max-w-xl text-lg text-muted-foreground sm:text-xl"
            >
              Simple tasks. Zero clutter.{" "}
              <span className="text-primary">Total focus.</span>
            </motion.p>

            {/* signature: focus-line that draws itself under the full hold duration, then fades slowly on exit */}
            <motion.div
              variants={subVariants}
              className="mt-1 h-[3px] w-40 overflow-hidden rounded-full bg-border"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } }}
                transition={{ duration: holdDuration / 1000, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-primary"
              />
            </motion.div>

            {/* CTA: skips the remaining hold time and drives the redirect */}
            <motion.button
              type="button"
              onClick={handleGetStarted}
              variants={ctaVariants}
              className="mt-4 rounded-full bg-primary px-8 py-3 text-base font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default IntroAnimation;
