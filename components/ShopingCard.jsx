const styles = {
  card: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
    overflow: "hidden",
    border: "1px solid rgba(148, 163, 184, 0.16)",
    borderRadius: "24px",
    background: "#111827",
    boxShadow: "0 24px 70px rgba(0, 0, 0, 0.32)",
  },
  visual: {
    position: "relative",
    minHeight: "330px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    overflow: "hidden",
    background:
      "radial-gradient(circle at 70% 25%, rgba(56, 189, 248, 0.3), transparent 28%), linear-gradient(145deg, #172033, #0b1019)",
  },
  glow: {
    width: "75%",
    aspectRatio: "1.9 / 1",
    border: "1px solid rgba(125, 211, 252, 0.45)",
    borderRadius: "48% 52% 22% 20% / 58% 62% 25% 28%",
    background:
      "linear-gradient(155deg, rgba(125, 211, 252, 0.22), rgba(15, 23, 42, 0.55))",
    boxShadow:
      "inset 0 1px 0 rgba(255,255,255,0.25), 0 22px 50px rgba(14, 165, 233, 0.18)",
    transform: "skewX(-7deg)",
  },
  visualLabel: {
    position: "absolute",
    left: "28px",
    bottom: "24px",
    color: "rgba(226, 232, 240, 0.68)",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "clamp(28px, 5vw, 56px)",
  },
  tag: {
    alignSelf: "flex-start",
    marginBottom: "18px",
    padding: "7px 11px",
    border: "1px solid rgba(56, 189, 248, 0.22)",
    borderRadius: "999px",
    color: "#7dd3fc",
    background: "rgba(14, 165, 233, 0.08)",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  name: {
    margin: 0,
    color: "#f8fafc",
    fontSize: "clamp(2rem, 5vw, 3.15rem)",
    fontWeight: 700,
    letterSpacing: "-0.045em",
    lineHeight: 1.05,
  },
  description: {
    margin: "18px 0 28px",
    color: "#94a3b8",
    fontSize: "0.98rem",
    lineHeight: 1.7,
  },
  specs: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    margin: "0 0 32px",
  },
  spec: {
    margin: 0,
    paddingTop: "16px",
    borderTop: "1px solid rgba(148, 163, 184, 0.16)",
  },
  value: {
    display: "block",
    color: "#e2e8f0",
    fontSize: "1rem",
    fontWeight: 700,
  },
  label: {
    display: "block",
    marginTop: "5px",
    color: "#64748b",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "18px",
  },
  price: {
    color: "#f8fafc",
    fontSize: "1.3rem",
    fontWeight: 750,
    letterSpacing: "-0.02em",
  },
  priceNote: {
    display: "block",
    marginTop: "3px",
    color: "#64748b",
    fontSize: "0.72rem",
    fontWeight: 500,
  },
  action: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "46px",
    padding: "0 20px",
    borderRadius: "12px",
    color: "#071018",
    background: "#38bdf8",
    fontSize: "0.86rem",
    fontWeight: 750,
    letterSpacing: "0.01em",
    textDecoration: "none",
  },
};

const specs = [
  { value: "3.2s", label: "0–100 km/h" },
  { value: "650 hp", label: "Power" },
  { value: "AWD", label: "Drivetrain" },
];

export default function ShopingCard() {
  return (
    <article style={styles.card}>
      <div style={styles.visual} aria-hidden="true">
        <div style={styles.glow} />
        <span style={styles.visualLabel}>Midnight specification</span>
      </div>

      <div style={styles.content}>
        <span style={styles.tag}>Limited allocation</span>
        <h3 style={styles.name}>Apex GT</h3>
        <p style={styles.description}>
          A focused grand tourer that pairs track-ready performance with the
          refinement and confidence required for every day.
        </p>

        <dl style={styles.specs} aria-label="Vehicle specifications">
          {specs.map((spec) => (
            <div key={spec.label} style={styles.spec}>
              <dd style={styles.value}>{spec.value}</dd>
              <dt style={styles.label}>{spec.label}</dt>
            </div>
          ))}
        </dl>

        <div style={styles.footer}>
          <p style={styles.price}>
            From $128,900
            <span style={styles.priceNote}>Excludes delivery</span>
          </p>
          <a href="#contact" style={styles.action}>
            Configure yours&nbsp; →
          </a>
        </div>
      </div>
    </article>
  );
}
