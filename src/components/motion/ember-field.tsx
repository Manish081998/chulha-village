// Ambient drifting-ember background, pure CSS keyframes (no canvas, no JS
// per-frame cost). Positions/delays are fixed rather than random so server
// and client markup match exactly — Math.random() in render would mismatch
// on hydration.
const EMBERS = [
  { left: "6%", size: 3, duration: 9, delay: 0 },
  { left: "18%", size: 2, duration: 11, delay: 1.5 },
  { left: "32%", size: 4, duration: 8, delay: 0.6 },
  { left: "47%", size: 2, duration: 12, delay: 2.4 },
  { left: "61%", size: 3, duration: 10, delay: 0.9 },
  { left: "74%", size: 2, duration: 13, delay: 3.1 },
  { left: "85%", size: 4, duration: 9.5, delay: 1.8 },
  { left: "93%", size: 2, duration: 11.5, delay: 0.3 },
];

export function EmberField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      {EMBERS.map((ember, index) => (
        <span
          key={index}
          className="ember-particle absolute bottom-0 rounded-full bg-accent"
          style={{
            left: ember.left,
            width: ember.size,
            height: ember.size,
            animationDuration: `${ember.duration}s`,
            animationDelay: `${ember.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
