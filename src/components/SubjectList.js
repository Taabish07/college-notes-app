function SubjectList({ subjects, onSelect }) {
  return (
    <div>
      {Object.keys(subjects).map((subject) => (
        <button
          key={subject}
          onClick={() => onSelect(subject)}
          style={{
            margin: "5px",
            padding: "10px 15px",
            cursor: "pointer"
          }}
        >
          {subject}
        </button>
      ))}
    </div>
  );
}

export default SubjectList;
