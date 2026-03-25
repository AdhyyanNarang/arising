import { useState, useEffect, useRef } from "react";

const PHASE1_STEPS = [
  { num: 1, text: "Read others' stories — obstacles they hit, paths they took" },
  { num: 2, text: "Find the 80/20 — what 20% of actions drive 80% of progress?" },
  { num: 3, text: "Make an end-to-end plan" },
  { num: 4, text: "Murphyjitsu — if this failed, why? Repeat until you'd be shocked if it didn't work" },
];

const PHASE2_POINTS = [
  "Plans are sequences. Each step has a probability of failure.",
  "Don't spend weeks on the predictable part only to discover the risky part is impossible.",
  "Try the high-risk steps first. Maximize for information gained.",
  "If something will clearly fail — redesign. Back to Phase 1.",
];

const CYCLE_STEPS = [
  { num: 5, label: "Attempt", text: "Execute your plan" },
  { num: 6, label: "Obstacle", text: "Hit an unforeseen problem. Don't let it kill the goal." },
  { num: 7, label: "Diagnose", text: "Find the root cause" },
  { num: 8, label: "Design", text: "Create a workaround — simpler strategies first" },
  { num: 9, label: "Re-attempt", text: "Try it. If it works → back to step 5. If not → back to step 8." },
];

export default function GoalViz() {
  const [activePhase, setActivePhase] = useState(null);
  const [visibleSteps, setVisibleSteps] = useState([]);
  const [cycleIndex, setCycleIndex] = useState(-1);
  const [cycleRunning, setCycleRunning] = useState(false);
  const [showQuit, setShowQuit] = useState(false);
  const [entered, setEntered] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setEntered(true), 300);
  }, []);

  useEffect(() => {
    if (activePhase === 0) {
      setVisibleSteps([]);
      PHASE1_STEPS.forEach((_, i) => {
        setTimeout(() => setVisibleSteps((p) => [...p, i]), 300 + i * 400);
      });
    } else if (activePhase === 1) {
      setVisibleSteps([]);
      PHASE2_POINTS.forEach((_, i) => {
        setTimeout(() => setVisibleSteps((p) => [...p, i]), 300 + i * 350);
      });
    } else if (activePhase === 2) {
      setCycleIndex(-1);
      setCycleRunning(false);
    } else if (activePhase === 3) {
      setShowQuit(false);
      setTimeout(() => setShowQuit(true), 600);
    }
  }, [activePhase]);

  const startCycle = () => {
    if (cycleRunning) return;
    setCycleRunning(true);
    setCycleIndex(0);
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      if (i >= CYCLE_STEPS.length) {
        // Loop back
        setTimeout(() => {
          setCycleIndex(0);
          i = 0;
        }, 1200);
      } else {
        setCycleIndex(i);
      }
    }, 1600);
  };

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const stopCycle = () => {
    setCycleRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const phases = [
    { label: "Plan", num: "I" },
    { label: "De-risk", num: "II" },
    { label: "Execute", num: "III" },
    { label: "Quit?", num: "—" },
  ];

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
        padding: "64px 24px 120px",
        position: "relative",
        zIndex: 2,
      }}>
        {/* Title */}
        <header style={{
          marginBottom: 56,
          opacity: entered ? 1 : 0,
          transform: entered ? "translateY(0)" : "translateY(12px)",
          transition: "all 1s ease",
        }}>
          <p style={{
            fontSize: 11,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#555",
            margin: "0 0 16px 0",
            fontFamily: "'Courier New', monospace",
          }}>Life</p>
          <h1 style={{
            fontSize: 28,
            fontWeight: 400,
            letterSpacing: 1,
            margin: "0 0 20px 0",
            color: "#e8e4dc",
          }}>
            How to Accomplish Any Goal
          </h1>
          <p style={{
            fontSize: 14,
            color: "#666",
            lineHeight: 1.8,
            fontStyle: "italic",
            margin: 0,
          }}>
            Something not worth doing is not worth doing well.
          </p>
        </header>

        {/* Phase selector — the journey line */}
        <nav style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 56,
          position: "relative",
          opacity: entered ? 1 : 0,
          transition: "opacity 0.8s ease 0.4s",
        }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: 24,
            right: 24,
            height: 1,
            background: "linear-gradient(to right, #c9a96e22, #c9a96e15, #c9a96e08)",
          }} />
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
          }}>
            {phases.map((p, i) => {
              const isActive = activePhase === i;
              return (
                <button
                  key={i}
                  onClick={() => { stopCycle(); setActivePhase(activePhase === i ? null : i); }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    padding: 0,
                    position: "relative",
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: `1.5px solid ${isActive ? "#c9a96e" : "#2a2a34"}`,
                    background: isActive ? "#c9a96e12" : "#0a0a0f",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.4s ease",
                  }}>
                    <span style={{
                      fontSize: 12,
                      color: isActive ? "#c9a96e" : "#555",
                      fontFamily: "'Courier New', monospace",
                      transition: "color 0.3s ease",
                    }}>{p.num}</span>
                  </div>
                  <span style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: isActive ? "#c9a96e" : "#444",
                    transition: "color 0.3s ease",
                  }}>{p.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ===== PHASE 1: PLAN ===== */}
        {activePhase === 0 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <h2 style={sectionTitle}>Making a Robust Plan</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {PHASE1_STEPS.map((step, i) => (
                <div key={i} style={{
                  display: "flex",
                  gap: 16,
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(201,169,110,0.05)",
                  opacity: visibleSteps.includes(i) ? 1 : 0,
                  transform: visibleSteps.includes(i) ? "translateX(0)" : "translateX(-16px)",
                  transition: "all 0.5s ease",
                }}>
                  <span style={{
                    fontSize: 24,
                    color: "#c9a96e",
                    fontWeight: 300,
                    lineHeight: 1,
                    opacity: 0.35,
                    flexShrink: 0,
                    width: 28,
                    textAlign: "right",
                    fontFamily: "'Courier New', monospace",
                  }}>{step.num}</span>
                  <p style={{
                    fontSize: 15,
                    color: "#aaa",
                    lineHeight: 1.7,
                    margin: 0,
                  }}>{step.text}</p>
                </div>
              ))}
            </div>
            {visibleSteps.length >= PHASE1_STEPS.length && (
              <div style={{
                marginTop: 32,
                padding: "16px 20px",
                background: "rgba(201,169,110,0.04)",
                borderLeft: "2px solid #c9a96e22",
                borderRadius: "0 4px 4px 0",
                animation: "fadeUp 0.5s ease 0.3s both",
              }}>
                <p style={{ fontSize: 13, color: "#777", lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>
                  The Murphyjitsu loop: imagine your plan failed. What's the most likely reason? 
                  Patch it. Repeat until failure would genuinely surprise you.
                </p>
              </div>
            )}
          </section>
        )}

        {/* ===== PHASE 2: DE-RISK ===== */}
        {activePhase === 1 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <h2 style={sectionTitle}>De-risking the Plan</h2>

            {/* Sequence visualization */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              marginBottom: 36,
              flexWrap: "wrap",
            }}>
              {["Tedious\nbut safe", "Tedious\nbut safe", "Tedious\nbut safe", "???", "???"].map((label, i) => {
                const isRisky = i >= 3;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{
                      padding: "10px 14px",
                      border: `1px solid ${isRisky ? "#c9a96e44" : "#1e1e28"}`,
                      borderRadius: 4,
                      background: isRisky ? "#c9a96e08" : "transparent",
                      animation: `fadeUp 0.4s ease ${i * 0.12}s both`,
                    }}>
                      <span style={{
                        fontSize: 10,
                        color: isRisky ? "#c9a96e" : "#555",
                        whiteSpace: "pre-line",
                        textAlign: "center",
                        display: "block",
                        lineHeight: 1.3,
                        letterSpacing: 0.5,
                      }}>{label}</span>
                    </div>
                    {i < 4 && (
                      <span style={{ color: "#333", fontSize: 10 }}>→</span>
                    )}
                  </div>
                );
              })}
            </div>

            <p style={{
              fontSize: 13,
              color: "#c9a96e",
              opacity: 0.6,
              marginBottom: 28,
              animation: "fadeUp 0.5s ease 0.5s both",
            }}>
              ↑ Try the uncertain steps first. Maximize information, not completion.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {PHASE2_POINTS.map((point, i) => (
                <p key={i} style={{
                  fontSize: 15,
                  color: "#999",
                  lineHeight: 1.7,
                  margin: 0,
                  paddingLeft: 16,
                  borderLeft: "1px solid #1e1e28",
                  opacity: visibleSteps.includes(i) ? 1 : 0,
                  transform: visibleSteps.includes(i) ? "translateY(0)" : "translateY(8px)",
                  transition: "all 0.5s ease",
                }}>
                  {point}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* ===== PHASE 3: EXECUTE (THE CYCLE) ===== */}
        {activePhase === 2 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <h2 style={sectionTitle}>Executing the Plan</h2>

            <p style={{
              fontSize: 14,
              color: "#666",
              lineHeight: 1.8,
              marginBottom: 36,
              fontStyle: "italic",
            }}>
              Pain + Reflection = Progress
            </p>

            {/* The cycle */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              position: "relative",
              marginBottom: 32,
            }}>
              {/* Return arrow */}
              <div style={{
                position: "absolute",
                right: -20,
                top: 0,
                bottom: 0,
                width: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <div style={{
                  width: 1,
                  height: "75%",
                  background: cycleRunning
                    ? "linear-gradient(to top, #c9a96e33, #c9a96e11)"
                    : "linear-gradient(to top, #1e1e2800, #1e1e28)",
                  transition: "all 0.5s ease",
                  position: "relative",
                }}>
                  <span style={{
                    position: "absolute",
                    top: -6,
                    left: -3,
                    fontSize: 8,
                    color: cycleRunning ? "#c9a96e44" : "#333",
                    transition: "color 0.5s ease",
                  }}>↑</span>
                </div>
              </div>

              {CYCLE_STEPS.map((step, i) => {
                const isActive = cycleIndex === i;
                const isPast = cycleIndex > i;
                return (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    padding: "14px 16px",
                    borderRadius: 4,
                    background: isActive ? "rgba(201,169,110,0.06)" : "transparent",
                    borderLeft: `2px solid ${isActive ? "#c9a96e" : isPast ? "#c9a96e22" : "#1a1a24"}`,
                    transition: "all 0.5s ease",
                  }}>
                    <div style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      border: `1px solid ${isActive ? "#c9a96e" : "#2a2a34"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 0.4s ease",
                      background: isActive ? "#c9a96e15" : "transparent",
                    }}>
                      <span style={{
                        fontSize: 10,
                        color: isActive ? "#c9a96e" : "#555",
                        fontFamily: "'Courier New', monospace",
                        transition: "color 0.3s ease",
                      }}>{step.num}</span>
                    </div>
                    <div>
                      <span style={{
                        fontSize: 12,
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        color: isActive ? "#c9a96e" : "#555",
                        transition: "color 0.3s ease",
                      }}>{step.label}</span>
                      <p style={{
                        fontSize: 14,
                        color: isActive ? "#bbb" : "#666",
                        margin: "4px 0 0 0",
                        lineHeight: 1.6,
                        transition: "color 0.4s ease",
                      }}>{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={cycleRunning ? stopCycle : startCycle}
              style={{
                padding: "10px 24px",
                background: "transparent",
                border: `1px solid ${cycleRunning ? "#c9a96e44" : "#2a2a34"}`,
                color: cycleRunning ? "#c9a96e" : "#666",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 12,
                letterSpacing: 1.5,
                transition: "all 0.3s ease",
              }}
            >
              {cycleRunning ? "Pause the cycle" : "Run the cycle ↻"}
            </button>

            <div style={{
              marginTop: 32,
              padding: "16px 20px",
              background: "rgba(201,169,110,0.04)",
              borderLeft: "2px solid #c9a96e22",
              borderRadius: "0 4px 4px 0",
            }}>
              <p style={{ fontSize: 13, color: "#777", lineHeight: 1.7, margin: 0 }}>
                Changing the plan <em>is</em> progress — you've learned something about the landscape. 
                Try simpler workarounds first. Welcome feedback, failure, and rejection as teachers.
              </p>
            </div>
          </section>
        )}

        {/* ===== WHEN TO QUIT ===== */}
        {activePhase === 3 && (
          <section style={{ animation: "fadeUp 0.6s ease both" }}>
            <h2 style={sectionTitle}>When Should I Drop the Goal?</h2>

            {showQuit && (
              <div style={{ animation: "fadeUp 0.6s ease both" }}>
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  marginBottom: 40,
                }}>
                  <div style={reasonCard}>
                    <span style={reasonLabel}>Values changed</span>
                    <p style={reasonText}>
                      The goal no longer aligns with who you are becoming.
                    </p>
                  </div>
                  <div style={reasonCard}>
                    <span style={reasonLabel}>Reality changed</span>
                    <p style={reasonText}>
                      Strategies that worked before no longer apply. 
                      The goal is infeasible, or requires more than you're willing to give.
                    </p>
                  </div>
                </div>

                <div style={{
                  textAlign: "center",
                  padding: "32px 0",
                  borderTop: "1px solid #1a1a24",
                  borderBottom: "1px solid #1a1a24",
                }}>
                  <p style={{
                    fontSize: 16,
                    color: "#c9a96e",
                    lineHeight: 1.8,
                    margin: 0,
                    opacity: 0.8,
                  }}>
                    But really ask yourself:
                  </p>
                  <p style={{
                    fontSize: 18,
                    color: "#e8e4dc",
                    lineHeight: 1.8,
                    margin: "12px 0 0 0",
                    fontStyle: "italic",
                  }}>
                    Have your values or reality actually changed — <br />
                    or are you just making excuses?
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Empty state */}
        {activePhase === null && entered && (
          <div style={{
            textAlign: "center",
            padding: "48px 0",
            animation: "fadeUp 0.6s ease both",
          }}>
            <p style={{ fontSize: 14, color: "#444", lineHeight: 1.8 }}>
              Choose a phase above to explore the journey.
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

const sectionTitle = {
  fontSize: 18,
  fontWeight: 400,
  color: "#d4cfc5",
  letterSpacing: 0.5,
  marginBottom: 28,
  marginTop: 0,
};

const reasonCard = {
  padding: "20px 24px",
  border: "1px solid #1a1a24",
  borderRadius: 4,
  background: "rgba(201,169,110,0.02)",
};

const reasonLabel = {
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  color: "#c9a96e",
  opacity: 0.6,
  fontFamily: "'Courier New', monospace",
};

const reasonText = {
  fontSize: 15,
  color: "#999",
  lineHeight: 1.7,
  margin: "8px 0 0 0",
};
