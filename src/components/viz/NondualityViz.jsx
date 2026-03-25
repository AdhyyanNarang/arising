import { useState, useEffect, useRef } from "react";

const PHASES = [
  {
    id: "problem",
    label: "The List",
  },
  {
    id: "spiral",
    label: "The Spiral",
  },
  {
    id: "release",
    label: "The Release",
  },
  {
    id: "won",
    label: "Already Won",
  },
];

const INITIAL_GOALS = [
  "Complete work tasks for tomorrow",
  "Put Cholula in food",
  "Placate Bob",
  "Save the world from AI",
  "Do laundry",
];

const SPAWNED_GOALS = [
  "Finish the report draft",
  "Reply to 14 emails",
  "Buy Cholula (we're out)",
  "Figure out why Bob is upset",
  "Research alignment approaches",
  "Separate whites from colors",
  "Schedule meeting with team",
  "Read that paper on RLHF",
  "Fix the bug in experiment code",
  "Call mom back",
  "Renew library books",
  "Grocery shopping",
  "Write the related works section",
  "Update slides for defense",
  "Pay electricity bill",
  "Text back three people",
  "Clean the apartment",
  "Review PR from collaborator",
  "Book dentist appointment",
  "Figure out taxes",
  "Solve interpretability",
  "Meditate (ironically)",
  "Sleep 8 hours (impossible)",
  "Be happy (pending)",
];

const REALIZATIONS = [
  "You are safe right now.",
  "You have people who care about you.",
  "Endless books to read, places to visit.",
  "You can sit and learn about yourself.",
  "You had goals before — you crushed them.",
  "Billions would trade places with you.",
];

export default function NondualityViz() {
  const [phase, setPhase] = useState(0);
  const [visibleGoals, setVisibleGoals] = useState([]);
  const [spawnedVisible, setSpawnedVisible] = useState([]);
  const [checkedGoals, setCheckedGoals] = useState(new Set());
  const [showNewGoals, setShowNewGoals] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const [visibleRealizations, setVisibleRealizations] = useState([]);
  const [breathPhase, setBreathPhase] = useState("in");
  const [showFinal, setShowFinal] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const timerRef = useRef(null);

  // Phase 0: Animate goals appearing
  useEffect(() => {
    if (phase === 0) {
      setVisibleGoals([]);
      setCheckedGoals(new Set());
      setShowNewGoals(false);
      INITIAL_GOALS.forEach((_, i) => {
        setTimeout(() => {
          setVisibleGoals((prev) => [...prev, i]);
        }, 400 + i * 350);
      });
    }
  }, [phase]);

  // Phase 1: Spiral of spawned goals
  useEffect(() => {
    if (phase === 1) {
      setSpawnedVisible([]);
      SPAWNED_GOALS.forEach((_, i) => {
        setTimeout(() => {
          setSpawnedVisible((prev) => [...prev, i]);
        }, i * 120);
      });
    }
  }, [phase]);

  // Phase 2: Dissolve and realizations
  useEffect(() => {
    if (phase === 2) {
      setDissolving(true);
      setVisibleRealizations([]);
      setTimeout(() => {
        REALIZATIONS.forEach((_, i) => {
          setTimeout(() => {
            setVisibleRealizations((prev) => [...prev, i]);
          }, i * 900);
        });
      }, 1200);
    } else {
      setDissolving(false);
    }
  }, [phase]);

  // Phase 3: Breathing + final
  useEffect(() => {
    if (phase === 3) {
      setShowFinal(false);
      setShowQuote(false);
      const interval = setInterval(() => {
        setBreathPhase((p) => (p === "in" ? "out" : "in"));
      }, 4000);
      timerRef.current = interval;
      setTimeout(() => setShowFinal(true), 1500);
      setTimeout(() => setShowQuote(true), 3500);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleCheck = (i) => {
    const next = new Set(checkedGoals);
    next.add(i);
    setCheckedGoals(next);
    if (next.size === INITIAL_GOALS.length) {
      setTimeout(() => setShowNewGoals(true), 600);
    }
  };

  const navTo = (i) => setPhase(i);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e4dc",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Subtle grain overlay */}
      <div style={{
        position: "fixed",
        inset: 0,
        opacity: 0.03,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        pointerEvents: "none",
        zIndex: 1,
      }} />

      {/* Navigation dots */}
      <nav style={{
        position: "fixed",
        top: "50%",
        right: 20,
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        zIndex: 100,
      }}>
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => navTo(i)}
            title={p.label}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              border: `1.5px solid ${phase === i ? "#c9a96e" : "#555"}`,
              background: phase === i ? "#c9a96e" : "transparent",
              cursor: "pointer",
              transition: "all 0.5s ease",
              padding: 0,
            }}
          />
        ))}
      </nav>

      {/* Phase labels */}
      <div style={{
        position: "fixed",
        top: 28,
        left: 0,
        right: 0,
        textAlign: "center",
        zIndex: 100,
        fontSize: 11,
        letterSpacing: 4,
        textTransform: "uppercase",
        color: "#666",
        transition: "all 0.8s ease",
      }}>
        {PHASES[phase].label}
      </div>

      <div style={{
        maxWidth: 640,
        margin: "0 auto",
        padding: "80px 24px",
        position: "relative",
        zIndex: 2,
      }}>

        {/* ========== PHASE 0: THE LIST ========== */}
        {phase === 0 && (
          <div style={{
            animation: "fadeUp 0.8s ease both",
          }}>
            <p style={{
              fontSize: 14,
              color: "#777",
              lineHeight: 1.8,
              marginBottom: 40,
              fontStyle: "italic",
            }}>
              Ok, once all of this stuff is sorted out, <em>then</em> we can relax.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {INITIAL_GOALS.map((goal, i) => {
                const visible = visibleGoals.includes(i);
                const checked = checkedGoals.has(i);
                return (
                  <div
                    key={i}
                    onClick={() => !checked && visible && handleCheck(i)}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(-20px)",
                      transition: "all 0.5s ease",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "14px 0",
                      cursor: checked ? "default" : "pointer",
                      borderBottom: "1px solid #1a1a24",
                    }}
                  >
                    <div style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      border: `1.5px solid ${checked ? "#c9a96e" : "#444"}`,
                      background: checked ? "#c9a96e" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s ease",
                      flexShrink: 0,
                    }}>
                      {checked && (
                        <span style={{ color: "#0a0a0f", fontSize: 13, fontWeight: 700 }}>✓</span>
                      )}
                    </div>
                    <span style={{
                      fontSize: 17,
                      textDecoration: checked ? "line-through" : "none",
                      color: checked ? "#555" : "#e8e4dc",
                      transition: "all 0.3s ease",
                    }}>
                      {goal}
                    </span>
                  </div>
                );
              })}
            </div>

            {visibleGoals.length === INITIAL_GOALS.length && checkedGoals.size < INITIAL_GOALS.length && (
              <p style={{
                marginTop: 32,
                fontSize: 13,
                color: "#555",
                animation: "fadeUp 0.6s ease both",
              }}>
                Check them all off. Then you can relax.
              </p>
            )}

            {showNewGoals && (
              <div style={{ animation: "fadeUp 0.6s ease both", marginTop: 40 }}>
                <p style={{
                  fontSize: 14,
                  color: "#c9a96e",
                  marginBottom: 20,
                  fontStyle: "italic",
                }}>
                  Meanwhile, 717 new things have gone wrong...
                </p>
                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}>
                  {SPAWNED_GOALS.slice(0, 8).map((g, i) => (
                    <span key={i} style={{
                      fontSize: 12,
                      color: "#888",
                      padding: "4px 12px",
                      border: "1px solid #222",
                      borderRadius: 20,
                      animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
                    }}>{g}</span>
                  ))}
                  <span style={{
                    fontSize: 12,
                    color: "#555",
                    padding: "4px 12px",
                    animation: "fadeUp 0.4s ease 0.7s both",
                  }}>+ 709 more...</span>
                </div>
                <button
                  onClick={() => setPhase(1)}
                  style={{
                    marginTop: 36,
                    padding: "10px 28px",
                    background: "transparent",
                    border: "1px solid #333",
                    color: "#888",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontSize: 13,
                    letterSpacing: 1,
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#c9a96e"; e.target.style.color = "#c9a96e"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "#333"; e.target.style.color = "#888"; }}
                >
                  Keep going →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========== PHASE 1: THE SPIRAL ========== */}
        {phase === 1 && (
          <div style={{ animation: "fadeUp 0.8s ease both" }}>
            <p style={{
              fontSize: 14,
              color: "#777",
              lineHeight: 1.8,
              marginBottom: 12,
              fontStyle: "italic",
            }}>
              Goals spawn subgoals. Subgoals spawn further subgoals.
            </p>
            <p style={{
              fontSize: 14,
              color: "#555",
              lineHeight: 1.8,
              marginBottom: 40,
              fontStyle: "italic",
            }}>
              And we keep checking off items until we die.
            </p>

            <div style={{
              position: "relative",
              minHeight: 420,
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              alignContent: "flex-start",
            }}>
              {SPAWNED_GOALS.map((goal, i) => {
                const visible = spawnedVisible.includes(i);
                const hue = (i * 15 + 20) % 60 + 10;
                return (
                  <span
                    key={i}
                    style={{
                      fontSize: 11 + Math.random() * 4,
                      color: `hsl(${hue}, 30%, ${45 - i * 0.5}%)`,
                      padding: "5px 12px",
                      border: `1px solid hsl(${hue}, 20%, 18%)`,
                      borderRadius: 3,
                      opacity: visible ? (1 - i * 0.02) : 0,
                      transform: visible
                        ? `rotate(${(i % 2 === 0 ? 1 : -1) * (i * 0.3)}deg)`
                        : "scale(0.8)",
                      transition: "all 0.4s ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {goal}
                  </span>
                );
              })}
              {spawnedVisible.length >= 20 && (
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 120,
                  background: "linear-gradient(transparent, #0a0a0f)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  paddingBottom: 10,
                }}>
                  <span style={{
                    fontSize: 13,
                    color: "#555",
                    animation: "pulse 2s ease infinite",
                  }}>
                    ∞
                  </span>
                </div>
              )}
            </div>

            {spawnedVisible.length >= SPAWNED_GOALS.length && (
              <div style={{ animation: "fadeUp 0.8s ease 0.5s both", marginTop: 40, textAlign: "center" }}>
                <p style={{ fontSize: 15, color: "#888", marginBottom: 8 }}>
                  Hmm. Something has gone wrong here.
                </p>
                <p style={{ fontSize: 13, color: "#555", marginBottom: 32 }}>
                  Let's try something different.
                </p>
                <button
                  onClick={() => setPhase(2)}
                  style={{
                    padding: "10px 28px",
                    background: "transparent",
                    border: "1px solid #333",
                    color: "#888",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontSize: 13,
                    letterSpacing: 1,
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#c9a96e"; e.target.style.color = "#c9a96e"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "#333"; e.target.style.color = "#888"; }}
                >
                  Let go →
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========== PHASE 2: THE RELEASE ========== */}
        {phase === 2 && (
          <div style={{ animation: "fadeUp 0.8s ease both", textAlign: "center" }}>
            {/* Dissolving goals */}
            <div style={{
              position: "relative",
              minHeight: 120,
              marginBottom: 40,
              overflow: "hidden",
            }}>
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                justifyContent: "center",
                opacity: dissolving ? 0 : 1,
                transform: dissolving ? "translateY(-30px)" : "translateY(0)",
                filter: dissolving ? "blur(8px)" : "blur(0)",
                transition: "all 1.5s ease",
              }}>
                {[...INITIAL_GOALS, ...SPAWNED_GOALS.slice(0, 6)].map((g, i) => (
                  <span key={i} style={{
                    fontSize: 11,
                    color: "#444",
                    padding: "3px 10px",
                    border: "1px solid #1a1a24",
                    borderRadius: 3,
                  }}>{g}</span>
                ))}
              </div>
            </div>

            {/* Realizations */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              alignItems: "center",
              minHeight: 320,
            }}>
              {REALIZATIONS.map((r, i) => {
                const visible = visibleRealizations.includes(i);
                return (
                  <p key={i} style={{
                    fontSize: 18,
                    color: "#c9a96e",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(16px)",
                    transition: "all 0.8s ease",
                    lineHeight: 1.6,
                    maxWidth: 400,
                    margin: 0,
                  }}>
                    {r}
                  </p>
                );
              })}
            </div>

            {visibleRealizations.length >= REALIZATIONS.length && (
              <button
                onClick={() => setPhase(3)}
                style={{
                  marginTop: 48,
                  padding: "10px 28px",
                  background: "transparent",
                  border: "1px solid #333",
                  color: "#888",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 13,
                  letterSpacing: 1,
                  transition: "all 0.3s ease",
                  animation: "fadeUp 0.8s ease both",
                }}
                onMouseEnter={(e) => { e.target.style.borderColor = "#c9a96e"; e.target.style.color = "#c9a96e"; }}
                onMouseLeave={(e) => { e.target.style.borderColor = "#333"; e.target.style.color = "#888"; }}
              >
                Breathe →
              </button>
            )}
          </div>
        )}

        {/* ========== PHASE 3: ALREADY WON ========== */}
        {phase === 3 && (
          <div style={{
            animation: "fadeUp 1s ease both",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "70vh",
            textAlign: "center",
          }}>
            {/* Ensō circle */}
            <div style={{ position: "relative", marginBottom: 48 }}>
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r="75"
                  fill="none"
                  stroke="#c9a96e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="440 30"
                  strokeDashoffset="0"
                  opacity="0.7"
                  style={{
                    animation: "drawCircle 2s ease forwards",
                    transformOrigin: "center",
                  }}
                />
              </svg>
              <div style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <div style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: "#c9a96e",
                  opacity: 0.4,
                  animation: breathPhase === "in"
                    ? "breatheIn 4s ease infinite"
                    : "breatheOut 4s ease infinite",
                }} />
              </div>
            </div>

            {showFinal && (
              <h1 style={{
                fontSize: 28,
                fontWeight: 400,
                color: "#e8e4dc",
                letterSpacing: 2,
                animation: "fadeUp 1.2s ease both",
                margin: "0 0 20px 0",
              }}>
                You have already won.
              </h1>
            )}

            {showQuote && (
              <div style={{ animation: "fadeUp 1.5s ease both" }}>
                <p style={{
                  fontSize: 15,
                  color: "#777",
                  lineHeight: 1.9,
                  maxWidth: 380,
                  margin: "0 auto 40px",
                }}>
                  What would you do in this moment if you were past the finish line rather than striving towards it?
                </p>
                <p style={{
                  fontSize: 13,
                  color: "#555",
                  fontStyle: "italic",
                  maxWidth: 360,
                  margin: "0 auto",
                  lineHeight: 1.7,
                }}>
                  Sorry Bob, you can be upset for another day. And AI Alignment isn't going to be solved tonight. So I'm gonna get a good night's rest and we'll talk about it tomorrow.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{
        position: "fixed",
        bottom: 24,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 8,
        zIndex: 100,
      }}>
        {phase > 0 && (
          <button
            onClick={() => setPhase(phase - 1)}
            style={{
              padding: "6px 16px",
              background: "rgba(10,10,15,0.8)",
              border: "1px solid #222",
              color: "#666",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 12,
              backdropFilter: "blur(8px)",
            }}
          >
            ← Back
          </button>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        @keyframes drawCircle {
          from { stroke-dashoffset: 470; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 0.7; }
        }
        @keyframes breatheIn {
          0% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(2.5); opacity: 0.15; }
          100% { transform: scale(1); opacity: 0.4; }
        }
        @keyframes breatheOut {
          0% { transform: scale(2.5); opacity: 0.15; }
          50% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2.5); opacity: 0.15; }
        }
      `}</style>
    </div>
  );
}
