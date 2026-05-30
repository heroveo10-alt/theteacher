import { useState, useEffect } from "react";

// ─── Helpers ─────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);
const getYouTubeId = (url) => {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
};

// ─── Default course ───────────────────────────────────────────────────────────
const defaultCourse = {
  title: "Introduction to Computing",
  lessons: [
    {
      id: uid(),
      title: "Welcome to Computing",
      blocks: [
        {
          id: uid(),
          type: "text",
          content:
            "Welcome to this course! Computing is all around us — from the phone in your pocket to the systems that run hospitals, banks, and the internet.\n\nIn this course, you'll learn the fundamentals of how computers work, how to think like a programmer, and how to solve problems algorithmically.",
        },
        {
          id: uid(),
          type: "video",
          videoId: "AkFi90lZmXA",
          title: "What is Computer Science?",
        },
        {
          id: uid(),
          type: "quiz",
          question: "What does CPU stand for?",
          options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Core Processing Uplink",
          ],
          correctIndex: 0,
          explanation:
            "CPU stands for Central Processing Unit — often called the 'brain' of the computer, responsible for executing instructions.",
        },
      ],
    },
  ],
};

// ─── Block type definitions ───────────────────────────────────────────────────
const BLOCK_TYPES = [
  { type: "text",  label: "Text",    icon: "text",  color: "#6366f1" },
  { type: "image", label: "Image",   icon: "image", color: "#0ea5e9" },
  { type: "video", label: "YouTube", icon: "video", color: "#ef4444" },
  { type: "quiz",  label: "Quiz",    icon: "quiz",  color: "#10b981" },
];

const newBlock = (type) => {
  const base = { id: uid(), type };
  if (type === "text")  return { ...base, content: "Enter your content here..." };
  if (type === "image") return { ...base, url: "", caption: "" };
  if (type === "video") return { ...base, videoId: "", title: "" };
  if (type === "quiz")  return {
    ...base,
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctIndex: 0,
    explanation: "Explain why this answer is correct.",
  };
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const PATHS = {
  text:        "M4 6h16M4 10h16M4 14h10",
  image:       "M4 16l4-4 4 4 4-6 4 6M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5z",
  video:       "M15 10l-6-4v8l6-4zM21 5H3a2 2 0 00-2 2v10a2 2 0 002 2h18a2 2 0 002-2V7a2 2 0 00-2-2z",
  quiz:        "M9 12l2 2 4-4M7 4H4a1 1 0 00-1 1v14a1 1 0 001 1h16a1 1 0 001-1V5a1 1 0 00-1-1h-3M9 4h6",
  plus:        "M12 4v16M4 12h16",
  trash:       "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
  edit:        "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  eye:         "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  lesson:      "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  chevronDown: "M19 9l-7 7-7-7",
  up:          "M5 15l7-7 7 7",
  down:        "M19 9l-7 7-7-7",
  check:       "M5 13l4 4L19 7",
  x:           "M6 18L18 6M6 6l12 12",
  save:        "M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4",
};

const Icon = ({ name, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={PATHS[name]} />
  </svg>
);

// ─── Shared styles ────────────────────────────────────────────────────────────
const inputStyle = {
  width: "100%", padding: "9px 12px", border: "1.5px solid #e5e7eb", borderRadius: 8,
  fontSize: 13, outline: "none", boxSizing: "border-box", color: "#374151",
  background: "#fff", fontFamily: "inherit", transition: "border-color 0.15s",
};
const labelStyle = {
  display: "block", fontSize: 11, fontWeight: 700, letterSpacing: 0.8,
  color: "#6b7280", marginBottom: 5, textTransform: "uppercase",
};
const iconBtn = {
  background: "none", border: "none", padding: 4, cursor: "pointer", color: "#6b7280",
  borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
};

// ─── View Blocks ──────────────────────────────────────────────────────────────
const TextBlockView = ({ block }) => (
  <div style={{ lineHeight: 1.85, color: "#374151", fontSize: 15, whiteSpace: "pre-wrap" }}>
    {block.content}
  </div>
);

const ImageBlockView = ({ block }) => (
  <div style={{ textAlign: "center" }}>
    {block.url ? (
      <>
        <img src={block.url} alt={block.caption || "Course image"}
          style={{ maxWidth: "100%", borderRadius: 10, boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }} />
        {block.caption && (
          <p style={{ marginTop: 8, color: "#6b7280", fontSize: 13, fontStyle: "italic" }}>
            {block.caption}
          </p>
        )}
      </>
    ) : (
      <div style={{ background: "#f1f5f9", borderRadius: 10, padding: "40px 20px",
        color: "#94a3b8", border: "2px dashed #cbd5e1" }}>
        <Icon name="image" size={32} />
        <p style={{ margin: "8px 0 0", fontSize: 13 }}>No image URL set</p>
      </div>
    )}
  </div>
);

const VideoBlockView = ({ block }) => (
  <div>
    {block.title && (
      <p style={{ fontWeight: 600, marginBottom: 10, color: "#374151" }}>{block.title}</p>
    )}
    {block.videoId ? (
      <div style={{ position: "relative", paddingBottom: "56.25%", borderRadius: 10,
        overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.15)" }}>
        <iframe
          src={`https://www.youtube.com/embed/${block.videoId}`}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen title={block.title || "Video"}
        />
      </div>
    ) : (
      <div style={{ background: "#fef2f2", borderRadius: 10, padding: "40px 20px",
        textAlign: "center", color: "#f87171", border: "2px dashed #fca5a5" }}>
        <Icon name="video" size={32} />
        <p style={{ margin: "8px 0 0", fontSize: 13 }}>No YouTube URL set</p>
      </div>
    )}
  </div>
);

const QuizBlockView = ({ block }) => {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selected === block.correctIndex;
  const reset = () => { setSelected(null); setSubmitted(false); };

  return (
    <div style={{ background: "linear-gradient(135deg,#f0fdf4,#ecfdf5)", borderRadius: 12,
      padding: 24, border: "1.5px solid #6ee7b7" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span style={{ background: "#10b981", color: "#fff", borderRadius: 6, padding: "2px 10px",
          fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>QUIZ</span>
      </div>
      <p style={{ fontWeight: 700, fontSize: 16, color: "#1f2937", marginBottom: 16, lineHeight: 1.5 }}>
        {block.question}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {block.options.map((opt, i) => {
          let bg = "#fff", border = "1.5px solid #d1fae5", textColor = "#374151";
          if (submitted) {
            if (i === block.correctIndex)             { bg = "#d1fae5"; border = "2px solid #10b981"; textColor = "#065f46"; }
            else if (i === selected)                  { bg = "#fee2e2"; border = "2px solid #ef4444"; textColor = "#7f1d1d"; }
          } else if (selected === i) {
            bg = "#ecfdf5"; border = "2px solid #10b981";
          }
          return (
            <button key={i} onClick={() => !submitted && setSelected(i)}
              style={{ background: bg, border, borderRadius: 8, padding: "12px 16px",
                textAlign: "left", cursor: submitted ? "default" : "pointer",
                color: textColor, fontSize: 14, fontWeight: selected === i ? 600 : 400,
                display: "flex", alignItems: "center", gap: 10, transition: "all 0.15s" }}>
              <span style={{ width: 24, height: 24, borderRadius: "50%",
                border: `2px solid ${selected === i ? "#10b981" : "#a7f3d0"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, flexShrink: 0,
                background: selected === i ? "#10b981" : "transparent",
                color: selected === i ? "#fff" : "#6b7280" }}>
                {submitted && i === block.correctIndex ? <Icon name="check" size={12} />
                  : submitted && i === selected && i !== block.correctIndex ? <Icon name="x" size={12} />
                  : String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {!submitted ? (
        <button onClick={() => selected !== null && setSubmitted(true)} disabled={selected === null}
          style={{ marginTop: 16, background: selected !== null ? "#10b981" : "#d1fae5",
            color: selected !== null ? "#fff" : "#a7f3d0", border: "none", borderRadius: 8,
            padding: "10px 24px", fontWeight: 700,
            cursor: selected !== null ? "pointer" : "not-allowed", fontSize: 14 }}>
          Check Answer
        </button>
      ) : (
        <div style={{ marginTop: 16 }}>
          <div style={{ background: isCorrect ? "#d1fae5" : "#fee2e2", borderRadius: 8,
            padding: "12px 16px", display: "flex", alignItems: "flex-start", gap: 10 }}>
            <span style={{ fontSize: 18 }}>{isCorrect ? "🎉" : "💡"}</span>
            <div>
              <p style={{ fontWeight: 700, margin: "0 0 4px", color: isCorrect ? "#065f46" : "#7f1d1d" }}>
                {isCorrect ? "Correct!" : "Not quite!"}
              </p>
              <p style={{ margin: 0, fontSize: 13, color: isCorrect ? "#047857" : "#b91c1c" }}>
                {block.explanation}
              </p>
            </div>
          </div>
          <button onClick={reset}
            style={{ marginTop: 10, background: "transparent", border: "1.5px solid #a7f3d0",
              borderRadius: 8, padding: "8px 20px", color: "#059669", fontWeight: 600,
              cursor: "pointer", fontSize: 13 }}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Edit Blocks ──────────────────────────────────────────────────────────────
const TextBlockEdit = ({ block, onChange }) => (
  <textarea value={block.content} onChange={(e) => onChange({ ...block, content: e.target.value })}
    style={{ ...inputStyle, minHeight: 120, resize: "vertical", fontFamily: "Georgia, serif", lineHeight: 1.7 }}
    placeholder="Write your lesson content here..." />
);

const ImageBlockEdit = ({ block, onChange }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
    <div>
      <label style={labelStyle}>Image URL</label>
      <input value={block.url} onChange={(e) => onChange({ ...block, url: e.target.value })}
        placeholder="https://example.com/image.jpg" style={inputStyle} />
    </div>
    <div>
      <label style={labelStyle}>Caption (optional)</label>
      <input value={block.caption} onChange={(e) => onChange({ ...block, caption: e.target.value })}
        placeholder="Describe the image..." style={inputStyle} />
    </div>
    {block.url && (
      <img src={block.url} alt="preview"
        style={{ maxWidth: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }}
        onError={(e) => { e.target.style.display = "none"; }} />
    )}
  </div>
);

const VideoBlockEdit = ({ block, onChange }) => {
  const [url, setUrl] = useState(block.videoId ? `https://youtu.be/${block.videoId}` : "");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div>
        <label style={labelStyle}>YouTube URL</label>
        <input value={url}
          onChange={(e) => { setUrl(e.target.value); const id = getYouTubeId(e.target.value); if (id) onChange({ ...block, videoId: id }); }}
          placeholder="https://www.youtube.com/watch?v=..." style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>Video Title (optional)</label>
        <input value={block.title} onChange={(e) => onChange({ ...block, title: e.target.value })}
          placeholder="What is this video about?" style={inputStyle} />
      </div>
      {block.videoId && (
        <div style={{ position: "relative", paddingBottom: "40%", borderRadius: 8, overflow: "hidden" }}>
          <iframe src={`https://www.youtube.com/embed/${block.videoId}`}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            allowFullScreen title="preview" />
        </div>
      )}
    </div>
  );
};

const QuizBlockEdit = ({ block, onChange }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div>
      <label style={labelStyle}>Question</label>
      <input value={block.question} onChange={(e) => onChange({ ...block, question: e.target.value })}
        placeholder="Enter your question..." style={inputStyle} />
    </div>
    <div>
      <label style={labelStyle}>Answer Options — click the radio to mark the correct answer</label>
      {block.options.map((opt, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <input type="radio" checked={block.correctIndex === i}
            onChange={() => onChange({ ...block, correctIndex: i })}
            style={{ accentColor: "#10b981", width: 16, height: 16, cursor: "pointer" }} />
          <input value={opt}
            onChange={(e) => { const opts = [...block.options]; opts[i] = e.target.value; onChange({ ...block, options: opts }); }}
            style={{ ...inputStyle, flex: 1, margin: 0, borderColor: block.correctIndex === i ? "#10b981" : "#e5e7eb" }}
            placeholder={`Option ${String.fromCharCode(65 + i)}`} />
        </div>
      ))}
    </div>
    <div>
      <label style={labelStyle}>Explanation (shown after answering)</label>
      <textarea value={block.explanation} onChange={(e) => onChange({ ...block, explanation: e.target.value })}
        style={{ ...inputStyle, minHeight: 70, resize: "vertical" }}
        placeholder="Explain the correct answer..." />
    </div>
  </div>
);

// ─── Block wrapper (edit) ─────────────────────────────────────────────────────
const BlockEditor = ({ block, onUpdate, onDelete, onMoveUp, onMoveDown }) => {
  const [expanded, setExpanded] = useState(true);
  const meta = BLOCK_TYPES.find((b) => b.type === block.type);
  const EditMap = { text: TextBlockEdit, image: ImageBlockEdit, video: VideoBlockEdit, quiz: QuizBlockEdit };
  const EditComponent = EditMap[block.type];

  return (
    <div style={{ border: "1.5px solid #e5e7eb", borderRadius: 12, overflow: "hidden",
      background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
      <div onClick={() => setExpanded(!expanded)}
        style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px",
          background: "#f9fafb", borderBottom: expanded ? "1px solid #e5e7eb" : "none", cursor: "pointer" }}>
        <span style={{ color: meta.color }}><Icon name={meta.icon} size={16} /></span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#374151", flex: 1 }}>{meta.label} Block</span>
        <button onClick={(e) => { e.stopPropagation(); onMoveUp(); }}   style={iconBtn}><Icon name="up"    size={14} /></button>
        <button onClick={(e) => { e.stopPropagation(); onMoveDown(); }} style={iconBtn}><Icon name="down"  size={14} /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(); }}
          style={{ ...iconBtn, color: "#ef4444" }}><Icon name="trash" size={14} /></button>
        <span style={{ color: "#9ca3af", transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
          <Icon name="chevronDown" size={14} />
        </span>
      </div>
      {expanded && <div style={{ padding: 16 }}><EditComponent block={block} onChange={onUpdate} /></div>}
    </div>
  );
};

// ─── Block wrapper (view) ─────────────────────────────────────────────────────
const BlockView = ({ block }) => {
  const ViewMap = { text: TextBlockView, image: ImageBlockView, video: VideoBlockView, quiz: QuizBlockView };
  const ViewComponent = ViewMap[block.type];
  const meta = BLOCK_TYPES.find((b) => b.type === block.type);
  if (!ViewComponent) return null;
  return (
    <div style={{ marginBottom: 28 }}>
      {block.type !== "text" && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <span style={{ color: meta.color, opacity: 0.7 }}><Icon name={meta.icon} size={14} /></span>
          <span style={{ fontSize: 11, fontWeight: 700, color: meta.color,
            textTransform: "uppercase", letterSpacing: 0.8, opacity: 0.7 }}>{meta.label}</span>
        </div>
      )}
      <ViewComponent block={block} />
    </div>
  );
};

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [course, setCourse] = useState(defaultCourse);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [mode, setMode] = useState("view");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [addingLesson, setAddingLesson] = useState(false);
  const [courseTitle, setCourseTitle] = useState(course.title);
  const [editingTitle, setEditingTitle] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("teaching-platform-course");
      if (raw) { const c = JSON.parse(raw); setCourse(c); setCourseTitle(c.title); }
    } catch (_) {}
  }, []);

  const save = () => {
    setSaving(true);
    try {
      localStorage.setItem("teaching-platform-course", JSON.stringify(course));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (_) {}
    setSaving(false);
  };

  const currentLesson = course.lessons[currentLessonIdx] ?? course.lessons[0];

  const updateLesson = (updated) =>
    setCourse({ ...course, lessons: course.lessons.map((l, i) => i === currentLessonIdx ? updated : l) });

  const updateBlock  = (idx, u) => updateLesson({ ...currentLesson, blocks: currentLesson.blocks.map((b, i) => i === idx ? u : b) });
  const deleteBlock  = (idx)    => updateLesson({ ...currentLesson, blocks: currentLesson.blocks.filter((_, i) => i !== idx) });

  const moveBlock = (idx, dir) => {
    const blocks = [...currentLesson.blocks];
    const next = idx + dir;
    if (next < 0 || next >= blocks.length) return;
    [blocks[idx], blocks[next]] = [blocks[next], blocks[idx]];
    updateLesson({ ...currentLesson, blocks });
  };

  const addBlock = (type) =>
    updateLesson({ ...currentLesson, blocks: [...currentLesson.blocks, newBlock(type)] });

  const addLesson = () => {
    if (!newLessonTitle.trim()) return;
    const lesson = { id: uid(), title: newLessonTitle.trim(), blocks: [newBlock("text")] };
    const lessons = [...course.lessons, lesson];
    setCourse({ ...course, lessons });
    setCurrentLessonIdx(lessons.length - 1);
    setNewLessonTitle(""); setAddingLesson(false); setMode("edit");
  };

  const deleteLesson = (idx) => {
    if (course.lessons.length === 1) return;
    const lessons = course.lessons.filter((_, i) => i !== idx);
    setCourse({ ...course, lessons });
    setCurrentLessonIdx(Math.max(0, idx - 1));
  };

  const commitCourseTitle = () => { setCourse({ ...course, title: courseTitle }); setEditingTitle(false); };

  const brand = "#4f46e5";

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc",
      fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <header style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 24px",
        display: "flex", alignItems: "center", gap: 12, height: 60, flexShrink: 0,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <span style={{ color: brand }}><Icon name="lesson" size={24} /></span>
        {editingTitle ? (
          <input value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)}
            onBlur={commitCourseTitle} onKeyDown={(e) => e.key === "Enter" && commitCourseTitle()}
            autoFocus style={{ ...inputStyle, fontSize: 16, fontWeight: 700, width: 300, color: brand }} />
        ) : (
          <h1 onClick={() => setEditingTitle(true)} title="Click to rename"
            style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1e1b4b", cursor: "pointer", letterSpacing: -0.3 }}>
            {course.title}
          </h1>
        )}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", background: "#f1f5f9", borderRadius: 10, padding: 3, gap: 2 }}>
          {[["view", "eye", "Student View"], ["edit", "edit", "Edit Content"]].map(([m, icon, label]) => (
            <button key={m} onClick={() => setMode(m)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
                borderRadius: 8, border: "none", background: mode === m ? "#fff" : "transparent",
                color: mode === m ? brand : "#6b7280", fontWeight: mode === m ? 700 : 500,
                fontSize: 13, cursor: "pointer",
                boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.15s" }}>
              <Icon name={icon} size={14} /> {label}
            </button>
          ))}
        </div>
        <button onClick={save}
          style={{ display: "flex", alignItems: "center", gap: 6,
            background: saved ? "#10b981" : brand, color: "#fff", border: "none",
            borderRadius: 8, padding: "8px 16px", fontWeight: 700, fontSize: 13,
            cursor: "pointer", transition: "background 0.2s" }}>
          <Icon name="save" size={14} /> {saving ? "Saving…" : saved ? "Saved!" : "Save"}
        </button>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <aside style={{ width: 250, background: "#1e1b4b", display: "flex",
          flexDirection: "column", flexShrink: 0, overflow: "hidden" }}>
          <div style={{ padding: "16px 16px 8px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <p style={{ margin: 0, fontSize: 10, fontWeight: 800, letterSpacing: 1.5,
              color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>Lessons</p>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 8 }}>
            {course.lessons.map((lesson, i) => (
              <div key={lesson.id} style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
                <button onClick={() => setCurrentLessonIdx(i)}
                  style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "9px 10px",
                    borderRadius: 8, border: "none",
                    background: i === currentLessonIdx ? "rgba(99,102,241,0.25)" : "transparent",
                    color: i === currentLessonIdx ? "#a5b4fc" : "rgba(255,255,255,0.65)",
                    textAlign: "left", cursor: "pointer", fontSize: 13,
                    fontWeight: i === currentLessonIdx ? 700 : 400, transition: "all 0.15s" }}>
                  <span style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                    background: i === currentLessonIdx ? "#6366f1" : "rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 800, color: "#fff" }}>{i + 1}</span>
                  <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {lesson.title}
                  </span>
                </button>
                {course.lessons.length > 1 && (
                  <button onClick={() => deleteLesson(i)}
                    style={{ ...iconBtn, color: "rgba(255,255,255,0.25)", padding: 4 }}>
                    <Icon name="x" size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <div style={{ padding: "8px 8px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {addingLesson ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <input value={newLessonTitle} onChange={(e) => setNewLessonTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addLesson()}
                  placeholder="Lesson title..." autoFocus
                  style={{ ...inputStyle, background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 12 }} />
                <div style={{ display: "flex", gap: 4 }}>
                  <button onClick={addLesson}
                    style={{ flex: 1, background: "#6366f1", color: "#fff", border: "none",
                      borderRadius: 6, padding: "6px 0", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                    Add
                  </button>
                  <button onClick={() => { setAddingLesson(false); setNewLessonTitle(""); }}
                    style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)",
                      border: "none", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAddingLesson(true)}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center",
                  gap: 6, padding: 9, border: "1.5px dashed rgba(255,255,255,0.2)", borderRadius: 8,
                  background: "transparent", color: "rgba(255,255,255,0.5)", fontSize: 12,
                  fontWeight: 600, cursor: "pointer" }}>
                <Icon name="plus" size={14} /> Add Lesson
              </button>
            )}
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, overflowY: "auto" }}>
          {currentLesson && (
            <>
              <div style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", padding: "28px 36px", color: "#fff" }}>
                {mode === "edit" ? (
                  <input value={currentLesson.title}
                    onChange={(e) => updateLesson({ ...currentLesson, title: e.target.value })}
                    style={{ ...inputStyle, background: "rgba(255,255,255,0.15)",
                      border: "1.5px solid rgba(255,255,255,0.3)", color: "#fff",
                      fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }} />
                ) : (
                  <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>
                    {currentLesson.title}
                  </h2>
                )}
                <p style={{ margin: "6px 0 0", opacity: 0.7, fontSize: 13 }}>
                  Lesson {currentLessonIdx + 1} of {course.lessons.length}
                  {" · "}{currentLesson.blocks.length} block{currentLesson.blocks.length !== 1 ? "s" : ""}
                </p>
              </div>

              <div style={{ padding: "28px 36px", maxWidth: 780, margin: "0 auto" }}>
                {mode === "view" ? (
                  <>
                    {currentLesson.blocks.map((block) => <BlockView key={block.id} block={block} />)}
                    <div style={{ display: "flex", justifyContent: "space-between",
                      marginTop: 36, paddingTop: 20, borderTop: "1px solid #e5e7eb" }}>
                      <button onClick={() => setCurrentLessonIdx(Math.max(0, currentLessonIdx - 1))}
                        disabled={currentLessonIdx === 0}
                        style={{ padding: "10px 20px", border: "1.5px solid #e5e7eb", borderRadius: 8,
                          background: "#fff", color: currentLessonIdx === 0 ? "#d1d5db" : "#374151",
                          fontWeight: 600, cursor: currentLessonIdx === 0 ? "not-allowed" : "pointer", fontSize: 14 }}>
                        ← Previous
                      </button>
                      <button onClick={() => setCurrentLessonIdx(Math.min(course.lessons.length - 1, currentLessonIdx + 1))}
                        disabled={currentLessonIdx === course.lessons.length - 1}
                        style={{ padding: "10px 20px", border: "none", borderRadius: 8,
                          background: currentLessonIdx === course.lessons.length - 1 ? "#f3f4f6" : brand,
                          color: currentLessonIdx === course.lessons.length - 1 ? "#9ca3af" : "#fff",
                          fontWeight: 700,
                          cursor: currentLessonIdx === course.lessons.length - 1 ? "not-allowed" : "pointer",
                          fontSize: 14 }}>
                        Next →
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {currentLesson.blocks.length === 0 && (
                      <div style={{ textAlign: "center", padding: "60px 20px", color: "#9ca3af" }}>
                        <Icon name="plus" size={36} />
                        <p style={{ marginTop: 12, fontSize: 15 }}>No blocks yet. Add your first content block below!</p>
                      </div>
                    )}
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {currentLesson.blocks.map((block, i) => (
                        <BlockEditor key={block.id} block={block}
                          onUpdate={(u) => updateBlock(i, u)}
                          onDelete={() => deleteBlock(i)}
                          onMoveUp={() => moveBlock(i, -1)}
                          onMoveDown={() => moveBlock(i, 1)} />
                      ))}
                    </div>
                    <div style={{ marginTop: 20, padding: 20, background: "#f1f5f9",
                      borderRadius: 12, border: "1.5px dashed #cbd5e1" }}>
                      <p style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 700,
                        color: "#6b7280", textTransform: "uppercase", letterSpacing: 0.8 }}>
                        Add Content Block
                      </p>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {BLOCK_TYPES.map(({ type, label, icon, color }) => (
                          <button key={type} onClick={() => addBlock(type)}
                            style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px",
                              background: "#fff", border: `1.5px solid ${color}`, borderRadius: 8,
                              color, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                            <Icon name={icon} size={15} /> {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
