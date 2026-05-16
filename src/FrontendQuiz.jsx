import { useState, useEffect, useCallback } from "react";

const ALL_QUESTIONS = [
  { q: "What does 'semantic HTML' mean?", correct: "Using elements that convey meaning about their content", options: ["Using only lowercase tag names", "Using elements that convey meaning about their content", "Writing HTML without any CSS classes"] },
  { q: "What is the difference between 'id' and 'class' attributes?", correct: "id must be unique per page; class can be shared by many elements", options: ["id is for styling, class is for JavaScript", "id must be unique per page; class can be shared by many elements", "id can only be used on div elements"] },
  { q: "What does DOCTYPE html declaration do?", correct: "Tells the browser to use standards mode rendering", options: ["Defines the document's language", "Tells the browser to use standards mode rendering", "Links the HTML file to a CSS stylesheet"] },
  { q: "What is the difference between 'href' and 'src'?", correct: "href links an external resource; src embeds a resource into the page", options: ["href is for images; src is for links", "href links an external resource; src embeds a resource into the page", "They are identical and interchangeable"] },
  { q: "What does 'defer' do on a script tag?", correct: "Downloads in parallel, executes after HTML parsing is done", options: ["Prevents the script from ever loading", "Downloads in parallel, executes after HTML parsing is done", "Makes the script execute before any HTML is parsed"] },
  { q: "What is the CSS box model made of?", correct: "Content, padding, border, and margin", options: ["Header, body, footer, and sidebar", "Content, padding, border, and margin", "Width, height, color, and position"] },
  { q: "What does 'box-sizing: border-box' do?", correct: "Makes width include padding and border", options: ["Adds a border to every element automatically", "Makes width include padding and border", "Prevents elements from overflowing their container"] },
  { q: "What is CSS specificity?", correct: "The system that determines which CSS rule wins when multiple rules conflict", options: ["The order in which CSS rules are written", "The system that determines which CSS rule wins when multiple rules conflict", "The precision of a CSS selector's syntax"] },
  { q: "What does 'position: absolute' do?", correct: "Removes the element from normal flow; positions it relative to its nearest positioned ancestor", options: ["Fixes the element to the top of the screen", "Removes the element from normal flow; positions it relative to its nearest positioned ancestor", "Positions the element relative to the viewport only"] },
  { q: "What is Flexbox best used for?", correct: "One-dimensional layouts — aligning items along a row or column", options: ["Creating complex grid-based page layouts", "One-dimensional layouts — aligning items along a row or column", "Adding animations to elements"] },
  { q: "What is the difference between em and rem units?", correct: "em is relative to the parent font-size; rem is always relative to the root html element", options: ["em is for margins; rem is for font sizes", "em is relative to the parent font-size; rem is always relative to the root html element", "They are the same — both relative to the root element"] },
  { q: "What does display: none do vs visibility: hidden?", correct: "display: none removes the element from flow; visibility: hidden hides it but preserves its space", options: ["They are identical in behavior", "display: none removes the element from flow; visibility: hidden hides it but preserves its space", "visibility: hidden also removes the element from the document flow"] },
  { q: "What is a CSS pseudo-element?", correct: "A keyword that styles a specific part of an element, like ::before or ::after", options: ["A class added temporarily with JavaScript", "A keyword that styles a specific part of an element, like ::before or ::after", "An element that only exists in the virtual DOM"] },
  { q: "What is the difference between var, let, and const?", correct: "var is function-scoped; let and const are block-scoped; const can't be reassigned", options: ["They are all identical in modern JavaScript", "var is function-scoped; let and const are block-scoped; const can't be reassigned", "const is the same as let but only for numbers"] },
  { q: "What is hoisting in JavaScript?", correct: "Declarations are moved to the top of their scope before code runs", options: ["Importing modules at the top of a file", "Declarations are moved to the top of their scope before code runs", "Converting variables to uppercase at runtime"] },
  { q: "What is the difference between == and ===?", correct: "== coerces types before comparing; === compares value AND type strictly", options: ["They are identical in all cases", "== coerces types before comparing; === compares value AND type strictly", "=== is used only for comparing objects"] },
  { q: "What is a closure in JavaScript?", correct: "A function that retains access to variables from its outer scope even after that scope has finished", options: ["A method that closes a browser tab", "A function that retains access to variables from its outer scope even after that scope has finished", "A function with no return value"] },
  { q: "What is event delegation?", correct: "Attaching one listener to a parent to handle events from its children via bubbling", options: ["Passing events between two sibling elements", "Attaching one listener to a parent to handle events from its children via bubbling", "Preventing an event from firing more than once"] },
  { q: "What does the spread operator (...) do?", correct: "Expands an iterable into individual elements", options: ["Creates a deep clone of nested objects", "Expands an iterable into individual elements", "Merges two classes together"] },
  { q: "What is a Promise in JavaScript?", correct: "An object representing the eventual result of an asynchronous operation", options: ["A function that always returns true", "An object representing the eventual result of an asynchronous operation", "A way to declare constants asynchronously"] },
  { q: "What does async/await do?", correct: "Syntactic sugar over Promises making async code look synchronous", options: ["Runs two functions at exactly the same time", "Syntactic sugar over Promises making async code look synchronous", "A way to declare variables that load slowly"] },
  { q: "What is the JavaScript event loop?", correct: "The mechanism that lets JS handle async operations by moving callbacks from a queue to the call stack", options: ["A for-loop that repeats forever until stopped", "The mechanism that lets JS handle async operations by moving callbacks from a queue to the call stack", "A built-in animation timer in the browser"] },
  { q: "What does Array.map() do?", correct: "Returns a new array with each element transformed by the callback", options: ["Filters out falsy values from an array", "Returns a new array with each element transformed by the callback", "Sorts the array in ascending order"] },
  { q: "What does Array.filter() return?", correct: "A new array containing only elements that pass the test function", options: ["The first element that matches a condition", "A new array containing only elements that pass the test function", "The index of a matched element"] },
  { q: "What is the Fetch API?", correct: "A Promise-based API for making HTTP requests in the browser", options: ["A tool for downloading images automatically", "A Promise-based API for making HTTP requests in the browser", "A Node.js module for reading files"] },
  { q: "What is React?", correct: "A JavaScript library for building component-based user interfaces", options: ["A full-stack framework like Ruby on Rails", "A JavaScript library for building component-based user interfaces", "A CSS preprocessor for building themes"] },
  { q: "What is JSX?", correct: "A syntax extension that lets you write HTML-like code inside JavaScript", options: ["A version of JSON used by React", "A syntax extension that lets you write HTML-like code inside JavaScript", "A styling language unique to React"] },
  { q: "What is the difference between props and state in React?", correct: "Props are passed from parent to child (read-only); state is managed within a component and can change", options: ["Props are for styling; state is for data", "Props are passed from parent to child (read-only); state is managed within a component and can change", "They are the same thing called by different names"] },
  { q: "What does the useState hook do?", correct: "Adds local state to a functional component and triggers re-renders when updated", options: ["Fetches remote data when a component loads", "Adds local state to a functional component and triggers re-renders when updated", "Caches a value so it never re-renders"] },
  { q: "What is the useEffect hook used for?", correct: "Performing side effects like data fetching, subscriptions, or DOM manipulation after render", options: ["Storing values that should never trigger re-renders", "Performing side effects like data fetching, subscriptions, or DOM manipulation after render", "Replacing the need for useState in class components"] },
  { q: "What is the virtual DOM in React?", correct: "An in-memory representation of the real DOM that React diffs to apply minimal updates", options: ["A hidden iframe that React uses to sandbox code", "An in-memory representation of the real DOM that React diffs to apply minimal updates", "The DOM on a server during server-side rendering"] },
  { q: "Why is the key prop important in React lists?", correct: "It helps React identify which items changed, were added, or removed for efficient re-rendering", options: ["It styles each list item uniquely", "It helps React identify which items changed, were added, or removed for efficient re-rendering", "It prevents duplicate items from being added"] },
  { q: "What is a controlled component in React?", correct: "A form input whose value is driven by React state via onChange and setState", options: ["A component that cannot be re-rendered", "A form input whose value is driven by React state via onChange and setState", "A component that manages its own child components"] },
  { q: "What is lazy loading?", correct: "Deferring the load of resources until they are actually needed", options: ["Loading all assets before the page renders", "Deferring the load of resources until they are actually needed", "Caching assets permanently in the browser"] },
  { q: "What is code splitting?", correct: "Breaking a JS bundle into smaller chunks that load on demand", options: ["Dividing a project into multiple Git repositories", "Breaking a JS bundle into smaller chunks that load on demand", "Writing CSS and JS in separate files"] },
  { q: "What is Git used for?", correct: "Tracking changes to code over time and enabling team collaboration", options: ["Deploying websites to a server", "Tracking changes to code over time and enabling team collaboration", "Managing npm dependencies in a project"] },
  { q: "What is the difference between GET and POST?", correct: "GET retrieves data; POST sends data to create or update a resource", options: ["GET is faster; POST is more secure — they do the same thing", "GET retrieves data; POST sends data to create or update a resource", "POST is only used for file uploads"] },
  { q: "What is localStorage?", correct: "A browser API for persisting key-value data that survives browser restarts", options: ["A JavaScript array stored in memory during a session", "A browser API for persisting key-value data that survives browser restarts", "A server-side database built into the browser"] },
  { q: "What is JSON.stringify() used for?", correct: "Converting a JavaScript object into a JSON string", options: ["Parsing a JSON string into a JS object", "Converting a JavaScript object into a JSON string", "Validating that a string is valid JSON"] },
  { q: "What is destructuring in JavaScript?", correct: "Extracting values from arrays or objects into separate variables", options: ["Breaking a function into smaller functions", "Extracting values from arrays or objects into separate variables", "Removing properties from an object permanently"] },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepareQuestions(count = 15) {
  return shuffle(ALL_QUESTIONS).slice(0, count).map(item => ({
    ...item,
    options: shuffle(item.options),
  }));
}

const TOTAL = 15;

export default function App() {
  const [phase, setPhase] = useState("intro"); // intro | quiz | result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timedOut, setTimedOut] = useState(false);

  const startQuiz = useCallback(() => {
    setQuestions(prepareQuestions(TOTAL));
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setScore(0);
    setAnswers([]);
    setTimeLeft(30);
    setTimedOut(false);
    setPhase("quiz");
  }, []);

  useEffect(() => {
    if (phase !== "quiz" || confirmed) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      setConfirmed(true);
      setAnswers(prev => [...prev, { q: questions[current].q, chosen: null, correct: questions[current].correct, timedOut: true }]);
      return;
    }
    const t = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, confirmed, current, questions]);

  const handleSelect = (opt) => {
    if (confirmed) return;
    setSelected(opt);
  };

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    const isCorrect = selected === questions[current].correct;
    if (isCorrect) setScore(s => s + 1);
    setConfirmed(true);
    setAnswers(prev => [...prev, { q: questions[current].q, chosen: selected, correct: questions[current].correct, timedOut: false }]);
  };

  const handleNext = () => {
    if (current + 1 >= TOTAL) {
      setPhase("result");
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
      setTimedOut(false);
      setTimeLeft(30);
    }
  };

  const pct = Math.round((score / TOTAL) * 100);

  if (phase === "intro") return <Intro onStart={startQuiz} />;
  if (phase === "result") return <Result score={score} total={TOTAL} pct={pct} answers={answers} onRetry={startQuiz} />;

  const q = questions[current];
  const progress = ((current) / TOTAL) * 100;

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <span style={styles.topLabel}>Question {current + 1} of {TOTAL}</span>
        <div style={styles.timerWrap}>
          <svg width="36" height="36" viewBox="0 0 36 36" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="18" cy="18" r="15" fill="none" stroke="#1e293b" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15" fill="none"
              stroke={timeLeft <= 10 ? "#ef4444" : "#22d3ee"}
              strokeWidth="3"
              strokeDasharray={`${(timeLeft / 30) * 94.2} 94.2`}
              strokeLinecap="round"
              style={{ transition: "stroke-dasharray 1s linear, stroke 0.3s" }}
            />
          </svg>
          <span style={{ ...styles.timerNum, color: timeLeft <= 10 ? "#ef4444" : "#22d3ee" }}>{timeLeft}</span>
        </div>
        <span style={styles.scoreLabel}>Score: {score}</span>
      </div>

      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${progress}%` }} />
      </div>

      <div style={styles.card}>
        <div style={styles.qnum}>Q{current + 1}</div>
        <p style={styles.qtext}>{q.q}</p>

        <div style={styles.options}>
          {q.options.map((opt, i) => {
            let bg = "transparent";
            let border = "1.5px solid #334155";
            let color = "#cbd5e1";
            let icon = null;

            if (confirmed || timedOut) {
              if (opt === q.correct) {
                bg = "rgba(34,197,94,0.12)"; border = "1.5px solid #22c55e"; color = "#86efac";
                icon = "✓";
              } else if (opt === selected && opt !== q.correct) {
                bg = "rgba(239,68,68,0.12)"; border = "1.5px solid #ef4444"; color = "#fca5a5";
                icon = "✗";
              }
            } else if (selected === opt) {
              bg = "rgba(34,211,238,0.1)"; border = "1.5px solid #22d3ee"; color = "#67e8f9";
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                style={{ ...styles.optBtn, background: bg, border, color }}
                disabled={confirmed || timedOut}
              >
                <span style={styles.optLetter}>{["A","B","C"][i]}</span>
                <span style={styles.optText}>{opt}</span>
                {icon && <span style={styles.optIcon}>{icon}</span>}
              </button>
            );
          })}
        </div>

        {timedOut && !confirmed && (
          <p style={styles.timeoutMsg}>⏱ Time's up!</p>
        )}
        {timedOut && (
          <p style={styles.timeoutMsg}>Time's up! The correct answer was highlighted above.</p>
        )}

        <div style={styles.actionRow}>
          {!confirmed && !timedOut ? (
            <button
              style={{ ...styles.btn, opacity: selected ? 1 : 0.4, cursor: selected ? "pointer" : "not-allowed" }}
              onClick={handleConfirm}
              disabled={!selected}
            >
              Confirm Answer
            </button>
          ) : (
            <button style={styles.btn} onClick={handleNext}>
              {current + 1 >= TOTAL ? "See Results →" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Intro({ onStart }) {
  return (
    <div style={styles.page}>
      <div style={styles.introCard}>
        <div style={styles.badge}>JUNIOR FRONTEND</div>
        <h1 style={styles.introTitle}>Dev Quiz</h1>
        <p style={styles.introSub}>Test your knowledge across HTML, CSS, JavaScript & React</p>
        <div style={styles.introMeta}>
          <span style={styles.metaChip}>📋 15 questions</span>
          <span style={styles.metaChip}>⏱ 30s per question</span>
          <span style={styles.metaChip}>🎯 Random each attempt</span>
        </div>
        <button style={styles.startBtn} onClick={onStart}>Start Quiz</button>
        <p style={styles.introNote}>Questions are randomly selected & shuffled every attempt</p>
      </div>
    </div>
  );
}

function Result({ score, total, pct, answers, onRetry }) {
  const grade = pct >= 80 ? { label: "Excellent!", color: "#22c55e" } :
    pct >= 60 ? { label: "Good job!", color: "#22d3ee" } :
    pct >= 40 ? { label: "Keep practising", color: "#f59e0b" } :
    { label: "Needs work", color: "#ef4444" };

  return (
    <div style={styles.page}>
      <div style={styles.resultCard}>
        <p style={{ ...styles.gradeBadge, color: grade.color, borderColor: grade.color }}>{grade.label}</p>
        <div style={styles.scoreBig}>{score}<span style={styles.scoreOf}>/{total}</span></div>
        <p style={styles.scorePct}>{pct}% correct</p>

        <div style={styles.reviewList}>
          {answers.map((a, i) => (
            <div key={i} style={{ ...styles.reviewItem, borderLeft: `3px solid ${a.timedOut ? "#f59e0b" : a.chosen === a.correct ? "#22c55e" : "#ef4444"}` }}>
              <p style={styles.reviewQ}>{i + 1}. {a.q}</p>
              {a.timedOut ? (
                <p style={styles.reviewStatus}>⏱ Timed out — Correct: <em style={{ color: "#86efac" }}>{a.correct}</em></p>
              ) : a.chosen === a.correct ? (
                <p style={{ ...styles.reviewStatus, color: "#86efac" }}>✓ Correct</p>
              ) : (
                <p style={styles.reviewStatus}>✗ You answered: <em style={{ color: "#fca5a5" }}>{a.chosen}</em><br />Correct: <em style={{ color: "#86efac" }}>{a.correct}</em></p>
              )}
            </div>
          ))}
        </div>

        <button style={styles.startBtn} onClick={onRetry}>Try Again</button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0f1e",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "2rem 1rem",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  topBar: {
    position: "fixed",
    top: 0, left: 0, right: 0,
    background: "rgba(10,15,30,0.92)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 24px",
    zIndex: 100,
    borderBottom: "1px solid #1e293b",
  },
  topLabel: { color: "#64748b", fontSize: "13px", fontWeight: 500 },
  timerWrap: { position: "relative", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" },
  timerNum: { position: "absolute", fontSize: "11px", fontWeight: 700 },
  scoreLabel: { color: "#64748b", fontSize: "13px", fontWeight: 500 },
  progressBar: { position: "fixed", top: 57, left: 0, right: 0, height: 3, background: "#1e293b", zIndex: 100 },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #22d3ee, #818cf8)", transition: "width 0.4s ease", borderRadius: "0 2px 2px 0" },
  card: {
    marginTop: "80px",
    width: "100%",
    maxWidth: 620,
    background: "#0f172a",
    border: "1px solid #1e293b",
    borderRadius: 20,
    padding: "2rem",
  },
  qnum: { fontSize: "11px", letterSpacing: "0.12em", color: "#22d3ee", fontWeight: 700, marginBottom: 12, textTransform: "uppercase" },
  qtext: { fontSize: "18px", fontWeight: 600, color: "#f1f5f9", lineHeight: 1.55, marginBottom: "1.75rem" },
  options: { display: "flex", flexDirection: "column", gap: 10 },
  optBtn: {
    display: "flex", alignItems: "flex-start", gap: 12,
    padding: "14px 16px",
    borderRadius: 12,
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.15s",
    width: "100%",
  },
  optLetter: { fontSize: "12px", fontWeight: 700, color: "#475569", minWidth: 20, paddingTop: 2 },
  optText: { fontSize: "14px", lineHeight: 1.5, flex: 1 },
  optIcon: { fontSize: "16px", fontWeight: 700, marginLeft: "auto" },
  actionRow: { marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" },
  btn: {
    background: "linear-gradient(135deg, #22d3ee, #818cf8)",
    border: "none", borderRadius: 10,
    padding: "12px 28px",
    color: "#fff",
    fontWeight: 700, fontSize: "14px",
    cursor: "pointer",
    letterSpacing: "0.02em",
  },
  timeoutMsg: { marginTop: 12, fontSize: 13, color: "#f59e0b", textAlign: "center" },

  introCard: {
    maxWidth: 520, width: "100%",
    background: "#0f172a",
    border: "1px solid #1e293b",
    borderRadius: 24,
    padding: "3rem 2.5rem",
    textAlign: "center",
    marginTop: "2rem",
  },
  badge: { fontSize: "11px", letterSpacing: "0.14em", color: "#22d3ee", fontWeight: 700, marginBottom: 16 },
  introTitle: { fontSize: "52px", fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px", letterSpacing: "-0.02em" },
  introSub: { color: "#64748b", fontSize: "15px", lineHeight: 1.6, marginBottom: "1.5rem" },
  introMeta: { display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: "2rem" },
  metaChip: { background: "#1e293b", border: "1px solid #334155", borderRadius: 99, padding: "5px 14px", fontSize: "12px", color: "#94a3b8" },
  startBtn: {
    background: "linear-gradient(135deg, #22d3ee, #818cf8)",
    border: "none", borderRadius: 12,
    padding: "14px 48px",
    color: "#fff",
    fontWeight: 700, fontSize: "16px",
    cursor: "pointer",
    letterSpacing: "0.02em",
    display: "block", margin: "0 auto 1rem",
    width: "100%",
  },
  introNote: { color: "#334155", fontSize: "12px" },

  resultCard: {
    maxWidth: 580, width: "100%",
    background: "#0f172a",
    border: "1px solid #1e293b",
    borderRadius: 24,
    padding: "2.5rem 2rem",
    textAlign: "center",
    marginTop: "1rem",
  },
  gradeBadge: { fontSize: "13px", fontWeight: 700, border: "1px solid", borderRadius: 99, display: "inline-block", padding: "4px 16px", marginBottom: 16, letterSpacing: "0.05em" },
  scoreBig: { fontSize: "72px", fontWeight: 800, color: "#f1f5f9", lineHeight: 1 },
  scoreOf: { fontSize: "36px", color: "#475569", fontWeight: 600 },
  scorePct: { color: "#64748b", fontSize: "15px", margin: "8px 0 2rem" },
  reviewList: { textAlign: "left", display: "flex", flexDirection: "column", gap: 10, marginBottom: "2rem", maxHeight: 340, overflowY: "auto" },
  reviewItem: { background: "#0a0f1e", borderRadius: "0 10px 10px 0", padding: "12px 14px" },
  reviewQ: { fontSize: "13px", color: "#94a3b8", marginBottom: 6, lineHeight: 1.5 },
  reviewStatus: { fontSize: "12px", color: "#64748b", lineHeight: 1.6 },
};
