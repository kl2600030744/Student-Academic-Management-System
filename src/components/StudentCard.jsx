
export default function StudentCard({ student, onView }) {
  const {
    name,
    registerNumber,
    department,
    cgpa,
    status
  } = student;

  return (
    <article className="card">
      <h2>{name}</h2>

      <p className="muted">{registerNumber}</p>
      <p>{department}</p>

      <p>
        CGPA: <strong>{cgpa.toFixed(2)}</strong>
      </p>

      <span className={`badge ${status.toLowerCase().replace(" ", "-")}`}>
        {status}
      </span>

      <button
        type="button"
        className="btn"
        aria-haspopup="dialog"
        aria-label={`View details of ${name}`}
        onClick={() => onView(student)}
      >
        View Details
      </button>
    </article>
  );
}
