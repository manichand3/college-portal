function CourseCard({ name, code, teacher, year, department }) {
  return (
    <>
      <div className="bg-blue-300 rounded-2xl p-5">
        <p>name: {name}</p>
        <p>code : {code}</p>
        <p>teacher:{teacher}</p>
        <p>year: {year}</p>
        <p>department : {department}</p>
      </div>
    </>
  );
}

export default CourseCard;
