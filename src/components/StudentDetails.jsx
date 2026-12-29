
export default function StudentDetails({ student }) {
  const fields = [
    ["Name", student.name],
    ["Register Number", student.registerNumber],
    ["Department", student.department],
    ["CGPA", `${student.cgpa.toFixed(2)} / 10`],
    ["Academic Status", student.status]
  ];

  return (
    <dl className="details">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
