import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const subjectsData = {
  CSE: {
    "1": ["Algebra", "Physics"],
    "2": ["DSA", "OOPS"],
  },
  ECE: {
    "1": ["Basic Electronics"],
    "2": ["Signals", "Networks"],
  },
  MECH: {
    "1": ["Engineering Mechanics"],
    "2": ["Thermodynamics"],
  },
};

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [notes, setNotes] = useState([]);

  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingId, setEditingId] = useState(null);

  // 🔒 Protect dashboard
  useEffect(() => {
    if (!token) navigate("/login");
    else fetchNotes();
    // eslint-disable-next-line
  }, []);

  // 📥 Fetch notes
  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotes(res.data);
  };

  // 🔄 Reset form
  const resetForm = () => {
    setDepartment("");
    setSemester("");
    setSubject("");
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  // ➕ / ✏️ Add or Update topic
  const submitNote = async () => {
    if (!department || !semester || !subject || !title || !content) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {
      // UPDATE
      await axios.put(
        `http://localhost:5000/api/notes/${editingId}`,
        { department, semester, subject, title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } else {
      // ADD
      await axios.post(
        "http://localhost:5000/api/notes",
        { department, semester, subject, title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }

    resetForm();
    fetchNotes();
  };

  // ✏️ EDIT TOPIC (FIXED)
  const editNote = (note) => {
    setEditingId(note._id);

    // Set in correct order
    setDepartment(note.department);
    setSemester(note.semester);

    // Important: wait for dropdown to update
    setTimeout(() => {
      setSubject(note.subject);
    }, 0);

    setTitle(note.title);
    setContent(note.content);
  };

  // 🗑 Delete topic
  const deleteNote = async (id) => {
    if (!window.confirm("Delete this topic?")) return;

    await axios.delete(`http://localhost:5000/api/notes/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchNotes();
  };

  // 📚 GROUP NOTES BY SUBJECT
  const groupedNotes = notes.reduce((acc, note) => {
    if (!acc[note.subject]) acc[note.subject] = [];
    acc[note.subject].push(note);
    return acc;
  }, {});

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      {/* ADD / EDIT FORM */}
      <h3>{editingId ? "Edit Topic" : "Add Topic"}</h3>

      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option value="">Select Department</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
        <option value="MECH">MECH</option>
      </select>

      <select value={semester} onChange={(e) => setSemester(e.target.value)}>
        <option value="">Select Semester</option>
        <option value="1">Semester 1</option>
        <option value="2">Semester 2</option>
      </select>

      <select value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option value="">Select Subject</option>
        {department &&
          semester &&
          subjectsData[department]?.[semester]?.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
      </select>

      <input
        placeholder="Topic Title (e.g. Matrices)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Topic Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={submitNote}>
        {editingId ? "Update Topic" : "Add Topic"}
      </button>

      {editingId && (
        <button
          style={{ marginLeft: "10px", background: "#6b7280" }}
          onClick={resetForm}
        >
          Cancel
        </button>
      )}

      <hr />

      {/* SUBJECT → TOPICS VIEW */}
      <h3>Your Subjects & Topics</h3>

      {Object.keys(groupedNotes).length === 0 && (
        <p>No topics added yet</p>
      )}

      {Object.keys(groupedNotes).map((subj) => (
        <div key={subj} style={{ marginBottom: "30px" }}>
          <h3 style={{ borderBottom: "2px solid #ddd" }}>
            📘 {subj}
          </h3>

          {groupedNotes[subj].map((note) => (
            <div key={note._id} className="note-card">
              <h4>{note.title}</h4>
              <p>{note.content}</p>

              <button onClick={() => editNote(note)}>Edit</button>
              <button
                onClick={() => deleteNote(note._id)}
                style={{ marginLeft: "10px", background: "#dc2626" }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
