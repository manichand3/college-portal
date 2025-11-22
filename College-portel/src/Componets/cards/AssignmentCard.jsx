function AssignmentCard({ subject, title, dueDate }) {
  return (
    <p>
      {subject} – {title} (Due: {dueDate})
    </p>
  );
}

export default AssignmentCard;
