function NotesView({ subject, notes }) {
  if (!subject) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>{subject} Notes</h3>
      <p>{notes}</p>
    </div>
  );
}

export default NotesView;
