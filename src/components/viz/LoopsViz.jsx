import { useState, useEffect, useRef, useCallback } from "react";

/* ──────── Data ──────── */
const SECTIONS = [
  { id: "premise", num: "I", label: "The Loop" },
  { id: "mechanism", num: "II", label: "The Mechanism" },
  { id: "slack", num: "III", label: "Slack" },
  { id: "trajectories", num: "IV", label: "The Spiral" },
  { id: "paradox", num: "V", label: "The Turn" },
];

const NEG_LOOPS = [
  {
    name: "Social Withdrawal",
    steps: ["Feel down", "Cancel plans", "Friends stop reaching out", "Isolation deepens the belief"],
  },
  {
    name: "Anxiety Avoidance",
    steps: ["Anxiety rises", "Avoid the trigger", "Short-term relief", "Fear strengthens long-term"],
  },
  {
    name: "Sleep–Stress",
    steps: ["Stress disrupts sleep", "Exhaustion lowers coping", "Performance drops", "Stress increases"],
  },
];

const SLACK_DOMAINS = [
  { key: "financial", label: "Financial", desc: "Savings, stability, safety nets" },
  { key: "social", label: "Social", desc: "Friends who check in, people to call" },
  { key: "physical", label: "Physical", desc: "Energy, sleep, health" },
  { key: "emotional", label: "Emotional", desc: "Capacity to handle stress" },
  { key: "temporal", label: "Temporal", desc: "Breathing room in your schedule" },
  { key: "cognitive", label: "Cognitive", desc: "Focus, clarity, flexibility" },
  { key: "meaning", label: "Meaning", desc: "A sense that what you do matters" },
];

const DOWNWARD = [
  { label: "The Hit", text: "Something disrupts stability" },
  { label: "Slack Check", text: "No buffer left to absorb it" },
  { label: "First Loop", text: "Withdraw, avoid, stop sleeping" },
  { label: "Cascade", text: "One loop triggers another across domains" },
  { label: "Identity Shift", text: '"This is just who I am"' },
];

const UPWARD = [
  { label: "The Wedge", text: "Something small interrupts a loop" },
  { label: "First Positive Loop", text: "Tiny improvement fuels another" },
  { label: "Amplification", text: "One domain strengthens others" },
  { label: "Slack Rebuilds", text: "Energy, time, trust return" },
  { label: "Wellbeing", text: "Loops run in your favor" },
];

/* ──────── Components ──────── */

function LoopRing({ steps, active, direction = -1 }) {
  const n = steps.length;
  const r = 100;
  const cx = 130, cy = 130;

  return (
    <svg width={260} height={260} style={{ overflow: "visible" }}>
      {/* Connecting arcs */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1e28" strokeWidth={1} strokeDasharray="4 6" />
      {/* Arrow circle for direction */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={active >= 0 ? "#c9a96e22" : "transparent"}
        strokeWidth={1.5}
        strokeDasharray="8 4"
        style={{
          animation: active >= 0 ? `spin-${direction === -1 ? "cw" : "ccw"} 8s linear infinite` : "none",
        }}
      />
      {steps.map((step, i) => {
        const angle = (2 * Math.PI * i) / n - Math.PI / 2;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        const isActive = i === active;
        const isPast = active >= 0 && i < active;
        return (
          <g key={i}>
            <circle
              cx={x} cy={y} r={isActive ? 7 : 5}
              fill={isActive ? "#c9a96e" : isPast ? "#c9a96e44" : "#1e1e28"}
              stroke={isActive ? "#c9a96e" : "#2a2a34"}
              strokeWidth={1}
              style={{ transition: "all 0.5s ease" }}
            />
            <text
              x={x}
              y={y + (angle > 0 && angle < Math.PI ? 22 : -14)}
              textAnchor="middle"
              fill={isActive ? "#c9a96e" : "#666"}
              fontSize={11}
              fontFamily="'Palatino Linotype', Georgia, serif"
              style={{ transition: "fill 0.4s ease" }}
            >
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SlackBar({ domain, value }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "6px 0",
    }}>
      <span style={{
        fontSize: 11,
        color: "#777",
        width: 72,
        textAlign: "right",
        flexShrink: 0,
        letterSpacing: 0.5,
      }}>{domain.label}</span>
      <div style={{
        flex: 1,
        height: 4,
        background: "#1a1a24",
        borderRadius: 2,
        overflow: "hidden",
      }}>
        <div style={{
          width: `${value}%`,
          height: "100%",
          background: value > 60
            ? "#c9a96e"
            : value > 30
              ? "#c9a96e88"
              : "#c94e4e88",
          borderRadius: 2,
          transition: "width 0.8s ease, background 0.5s ease",
        }} />
      </div>
      <span style={{
        fontSize: 10,
        color: "#444",
        width: 24,
        fontFamily: "'Courier New', monospace",
      }}>{value}%</span>
    </div>
  );
}

/* ──────── Main ──────── */
export default function LoopsViz() {
  const [section, setSection] = useState(0);
  const [entered, setEntered] = useState(false);

  // Section I state
  const [loopDemo, setLoopDemo] = useState("negative");
  const [negStep, setNegStep] = useState(-1);
  const negInterval = useRef(null);

  // Section II state
  const [activeLoop, setActiveLoop] = useState(0);
  const [mechStep, setMechStep] = useState(-1);
  const mechInterval = useRef(null);

  // Section III state
  const [slackValues, setSlackValues] = useState(
    SLACK_DOMAINS.map(() => 70)
  );
  const [hitApplied, setHitApplied] = useState(false);

  // Section IV state
  const [spiralDir, setSpiralDir] = useState("down");
  const [spiralStep, setSpiralStep] = useState(-1);
  const spiralInterval = useRef(null);

  // Section V state
  const [turnVisible, setTurnVisible] = useState([]);

  useEffect(() => { setTimeout(() => setEntered(true), 200); }, []);

  // Cleanup intervals
  useEffect(() => {
    return () => {
      [negInterval, mechInterval, spiralInterval].forEach((ref) => {
        if (ref.current) clearInterval(ref.current);
      });
    };
  }, []);

  // Section I: simple loop demo
  useEffect(() => {
    if (section === 0) {
      if (negInterval.current) clearInterval(negInterval.current);
      setNegStep(0);
      let i = 0;
      negInterval.current = setInterval(() => {
        i = (i + 1) % 4;
        setNegStep(i);
      }, 1400);
    } else {
      if (negInterval.current) clearInterval(negInterval.current);
    }
  }, [section, loopDemo]);

  // Section II: mechanism loop
  useEffect(() => {
    if (section === 1) {
      if (mechInterval.current) clearInterval(mechInterval.current);
      setMechStep(0);
      let i = 0;
      mechInterval.current = setInterval(() => {
        i = (i + 1) % NEG_LOOPS[activeLoop].steps.length;
        setMechStep(i);
      }, 1400);
    } else {
      if (mechInterval.current) clearInterval(mechInterval.current);
    }
  }, [section, activeLoop]);

  // Section III: reset slack
  useEffect(() => {
    if (section === 2) {
      setSlackValues(SLACK_DOMAINS.map(() => 70));
      setHitApplied(false);
    }
  }, [section]);

  // Section IV: spiral animation
  useEffect(() => {
    if (section === 3) {
      if (spiralInterval.current) clearInterval(spiralInterval.current);
      setSpiralStep(0);
      let i = 0;
      const steps = spiralDir === "down" ? DOWNWARD : UPWARD;
      spiralInterval.current = setInterval(() => {
        i++;
        if (i >= steps.length) {
          clearInterval(spiralInterval.current);
        } else {
          setSpiralStep(i);
        }
      }, 1200);
    } else {
      if (spiralInterval.current) clearInterval(spiralInterval.current);
    }
  }, [section, spiralDir]);

  // Section V: gentle reveal
  useEffect(() => {
    if (section === 4) {
      setTurnVisible([]);
      const items = [0, 1, 2, 3];
      items.forEach((_, i) => {
        setTimeout(() => setTurnVisible((p) => [...p, i]), 500 + i * 800);
      });
    }
  }, [section]);

  const applyHit = () => {
    setHitApplied(true);
    setSlackValues((prev) =>
      prev.map((v) => Math.max(5, v - Math.floor(Math.random() * 40 + 20)))
    );
  };

  const restoreSlack = () => {
    setHitApplied(false);
    setSlackValues((prev) =>
      prev.map((v) => Math.min(95, v + Math.floor(Math.random() * 30 + 15)))
    );
  };

  const premiseLoop = loopDemo === "negative"
    ? ["Feel anxious", "Avoid", "Relief", "Fear grows"]
    : ["Sleep well", "More energy", "Take a walk", "Mood improves"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e4dc",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Grain */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none", zIndex: 1,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }} />

      <div style={{
        maxWidth: 620,
        margin: "0 auto",
        padding: "56px 24px 120px",
        position: "relative",
        zIndex: 2,
      }}>
        {/* Header */}
        <header style={{
          marginBottom: 48,
          opacity: entered ? 1 : 0,
          transform: entered ? "translateY(0)" : "translateY(12px)",
          transition: "all 1s ease",
        }}>
          <p style={{
            fontSize: 11, letterSpacing: 4, textTransform: "uppercase",
            color: "#555", margin: "0 0 16px 0", fontFamily: "'Courier New', monospace",
          }}>Philosophy</p>
          <h1 style={{
            fontSize: 26, fontWeight: 400, letterSpacing: 0.5,
            margin: "0 0 16px 0", color: "#e8e4dc", lineHeight: 1.3,
          }}>
            You're Not Broken — You're in a Loop
          </h1>
          <p style={{
            fontSize: 14, color: "#666", margin: 0, fontStyle: "italic", lineHeight: 1.7,
          }}>
            Mental health is not a fixed state. It's a moving system — and the direction of your loops determines the direction of your life.
          </p>
        </header>

        {/* Section nav */}
        <nav style={{
          display: "flex", gap: 0, marginBottom: 48,
          borderBottom: "1px solid #1a1a24",
          overflowX: "auto",
          opacity: entered ? 1 : 0,
          transition: "opacity 0.8s ease 0.3s",
        }}>
          {SECTIONS.map((s, i) => {
            const active = section === i;
            return (
              <button key={s.id} onClick={() => setSection(i)} style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "12px 14px",
                borderBottom: `2px solid ${active ? "#c9a96e" : "transparent"}`,
                transition: "all 0.3s ease",
                display: "flex", alignItems: "baseline", gap: 6,
                flexShrink: 0,
              }}>
                <span style={{
                  fontSize: 10, color: active ? "#c9a96e" : "#444",
                  fontFamily: "'Courier New', monospace", transition: "color 0.3s ease",
                }}>{s.num}</span>
                <span style={{
                  fontSize: 12, letterSpacing: 1, color: active ? "#c9a96e" : "#555",
                  transition: "color 0.3s ease",
                }}>{s.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ═══ I. PREMISE ═══ */}
        {section === 0 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
              <LoopRing steps={premiseLoop} active={negStep} />
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 36 }}>
              {["negative", "positive"].map((type) => (
                <button key={type} onClick={() => setLoopDemo(type)} style={{
                  padding: "6px 16px", borderRadius: 3, cursor: "pointer", fontSize: 11,
                  letterSpacing: 1.5, textTransform: "uppercase",
                  border: `1px solid ${loopDemo === type ? "#c9a96e44" : "#1e1e28"}`,
                  background: loopDemo === type ? "#c9a96e0a" : "transparent",
                  color: loopDemo === type ? "#c9a96e" : "#555",
                  transition: "all 0.3s ease",
                }}>
                  {type === "negative" ? "↻ Negative" : "↺ Positive"}
                </button>
              ))}
            </div>

            <div style={{
              padding: "20px 24px",
              background: "rgba(201,169,110,0.03)",
              borderLeft: "2px solid #c9a96e18",
              borderRadius: "0 4px 4px 0",
            }}>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8, margin: 0 }}>
                {loopDemo === "negative"
                  ? "Each step makes the next more likely. The relief rewards the loop. Soon, anxiety owns the steering wheel."
                  : "The same process works in reverse. A single good night's sleep gives you energy, which helps you take a walk, which improves mood, which helps you sleep again."
                }
              </p>
            </div>
          </section>
        )}

        {/* ═══ II. MECHANISM ═══ */}
        {section === 1 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
              {NEG_LOOPS.map((loop, i) => (
                <button key={i} onClick={() => setActiveLoop(i)} style={{
                  padding: "8px 16px", borderRadius: 3, cursor: "pointer", fontSize: 12,
                  border: `1px solid ${activeLoop === i ? "#c9a96e44" : "#1e1e28"}`,
                  background: activeLoop === i ? "#c9a96e0a" : "transparent",
                  color: activeLoop === i ? "#c9a96e" : "#666",
                  transition: "all 0.3s ease",
                }}>{loop.name}</button>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
              <LoopRing steps={NEG_LOOPS[activeLoop].steps} active={mechStep} />
            </div>

            <div style={{
              padding: "20px 24px",
              background: "rgba(201,169,110,0.03)",
              borderLeft: "2px solid #c9a96e18",
              borderRadius: "0 4px 4px 0",
            }}>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8, margin: "0 0 8px 0" }}>
                A loop doesn't just distort your perception — it reshapes your reality.
              </p>
              <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>
                When you withdraw, people really do reach out less. The world starts to mirror the loop's story, making it feel true.
              </p>
            </div>
          </section>
        )}

        {/* ═══ III. SLACK ═══ */}
        {section === 2 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <p style={{
              fontSize: 15, color: "#999", lineHeight: 1.8, marginBottom: 32,
            }}>
              Slack is the buffer between life's demands and your resources. When you have slack, setbacks are friction. Without it, every bump becomes a crash.
            </p>

            <div style={{ marginBottom: 28 }}>
              {SLACK_DOMAINS.map((d, i) => (
                <SlackBar key={d.key} domain={d} value={slackValues[i]} />
              ))}
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
              <button onClick={applyHit} style={{
                padding: "8px 20px", borderRadius: 3, cursor: "pointer", fontSize: 11,
                letterSpacing: 1.5, textTransform: "uppercase",
                border: "1px solid #c94e4e44",
                background: "#c94e4e08",
                color: "#c94e4e",
                transition: "all 0.3s ease",
              }}>
                Apply a stressor
              </button>
              <button onClick={restoreSlack} style={{
                padding: "8px 20px", borderRadius: 3, cursor: "pointer", fontSize: 11,
                letterSpacing: 1.5, textTransform: "uppercase",
                border: "1px solid #c9a96e44",
                background: "#c9a96e08",
                color: "#c9a96e",
                transition: "all 0.3s ease",
              }}>
                Restore slack
              </button>
            </div>

            <div style={{
              padding: "20px 24px",
              background: "rgba(201,169,110,0.03)",
              borderLeft: "2px solid #c9a96e18",
              borderRadius: "0 4px 4px 0",
            }}>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8, margin: 0 }}>
                Resilience isn't a mysterious trait — it's just having slack at the moment of impact. Two people face the same problem; one recovers, the other spirals. The difference isn't strength, it's buffer.
              </p>
            </div>
          </section>
        )}

        {/* ═══ IV. TRAJECTORIES ═══ */}
        {section === 3 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 36 }}>
              {["down", "up"].map((dir) => (
                <button key={dir} onClick={() => setSpiralDir(dir)} style={{
                  padding: "8px 20px", borderRadius: 3, cursor: "pointer", fontSize: 11,
                  letterSpacing: 1.5, textTransform: "uppercase",
                  border: `1px solid ${spiralDir === dir
                    ? (dir === "down" ? "#c94e4e44" : "#c9a96e44")
                    : "#1e1e28"}`,
                  background: spiralDir === dir
                    ? (dir === "down" ? "#c94e4e08" : "#c9a96e08")
                    : "transparent",
                  color: spiralDir === dir
                    ? (dir === "down" ? "#c94e4e" : "#c9a96e")
                    : "#555",
                  transition: "all 0.3s ease",
                }}>
                  {dir === "down" ? "↓ Downward" : "↑ Upward"}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
              {/* Vertical line */}
              <div style={{
                position: "absolute",
                left: 17,
                top: 8,
                bottom: 8,
                width: 1,
                background: spiralDir === "down"
                  ? "linear-gradient(to bottom, #c94e4e33, #c94e4e11)"
                  : "linear-gradient(to bottom, #c9a96e11, #c9a96e33)",
              }} />

              {(spiralDir === "down" ? DOWNWARD : UPWARD).map((step, i) => {
                const isActive = spiralStep >= i;
                const isCurrent = spiralStep === i;
                const color = spiralDir === "down" ? "#c94e4e" : "#c9a96e";
                return (
                  <div key={`${spiralDir}-${i}`} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    padding: "14px 16px 14px 0",
                    opacity: isActive ? 1 : 0.25,
                    transform: isActive ? "translateX(0)" : "translateX(-8px)",
                    transition: "all 0.6s ease",
                  }}>
                    <div style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: `1.5px solid ${isCurrent ? color : isActive ? color + "44" : "#1e1e28"}`,
                      background: isCurrent ? color + "15" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 0.5s ease",
                      position: "relative",
                      zIndex: 2,
                    }}>
                      <span style={{
                        fontSize: 10,
                        color: isCurrent ? color : "#555",
                        fontFamily: "'Courier New', monospace",
                        transition: "color 0.3s ease",
                      }}>{i + 1}</span>
                    </div>
                    <div>
                      <span style={{
                        fontSize: 12, letterSpacing: 2, textTransform: "uppercase",
                        color: isCurrent ? color : "#666",
                        transition: "color 0.4s ease",
                      }}>{step.label}</span>
                      <p style={{
                        fontSize: 14, color: isActive ? "#999" : "#555",
                        margin: "4px 0 0 0", lineHeight: 1.6,
                        transition: "color 0.4s ease",
                      }}>{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{
              marginTop: 28,
              padding: "16px 20px",
              background: "rgba(201,169,110,0.03)",
              borderLeft: "2px solid #c9a96e18",
              borderRadius: "0 4px 4px 0",
            }}>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8, margin: 0 }}>
                The same loops that sink you can lift you. The difference isn't who you are — it's which direction the system is running.
              </p>
            </div>
          </section>
        )}

        {/* ═══ V. THE PARADOX / GENTLE TURN ═══ */}
        {section === 4 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <p style={{
              fontSize: 15, color: "#999", lineHeight: 1.8, marginBottom: 12,
            }}>
              The impulse is to break out immediately. But urgency strengthens the loop.
            </p>
            <p style={{
              fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 40,
              fontStyle: "italic",
            }}>
              The harder you try to break the loop, the tighter it grips.
            </p>

            <h3 style={{
              fontSize: 13, letterSpacing: 3, textTransform: "uppercase",
              color: "#c9a96e", opacity: 0.5, fontWeight: 400, marginBottom: 28,
              fontFamily: "'Courier New', monospace",
            }}>The Gentle Turn</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { num: "1", text: "Notice the loop you're in. Name it without judgment." },
                { num: "2", text: "Add a drop of slack. The smallest action that creates breathing room." },
                { num: "3", text: "Let the feedback shift. Once upward, momentum takes over." },
              ].map((step, i) => (
                <div key={i} style={{
                  display: "flex", gap: 16, padding: "16px 20px",
                  border: "1px solid #1a1a24", borderRadius: 4,
                  background: turnVisible.includes(i) ? "rgba(201,169,110,0.03)" : "transparent",
                  opacity: turnVisible.includes(i) ? 1 : 0,
                  transform: turnVisible.includes(i) ? "translateY(0)" : "translateY(12px)",
                  transition: "all 0.7s ease",
                }}>
                  <span style={{
                    fontSize: 20, color: "#c9a96e", opacity: 0.3,
                    fontFamily: "'Courier New', monospace", flexShrink: 0,
                    lineHeight: 1,
                  }}>{step.num}</span>
                  <p style={{
                    fontSize: 15, color: "#bbb", lineHeight: 1.7, margin: 0,
                  }}>{step.text}</p>
                </div>
              ))}
            </div>

            {turnVisible.length >= 3 && (
              <div style={{
                marginTop: 48,
                textAlign: "center",
                animation: "fadeUp 1s ease 0.3s both",
              }}>
                <div style={{
                  width: 40, height: 1, background: "#c9a96e",
                  opacity: 0.15, margin: "0 auto 32px",
                }} />
                <p style={{
                  fontSize: 18, color: "#e8e4dc", lineHeight: 1.8,
                  margin: "0 0 12px 0",
                }}>
                  You were never broken.
                </p>
                <p style={{
                  fontSize: 15, color: "#777", lineHeight: 1.8,
                  margin: 0, fontStyle: "italic",
                }}>
                  You're a system learning to rebalance itself.
                </p>
              </div>
            )}
          </section>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-cw {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -75.4; }
        }
        @keyframes spin-ccw {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 75.4; }
        }
      `}</style>
    </div>
  );
}
