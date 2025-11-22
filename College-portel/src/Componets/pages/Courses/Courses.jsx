import CourseCard from "../../cards/CourseCard";
function Courses() {
  const coursesData = [
    {
      id: 1,
      name: "Data Structures",
      code: "CSE201",
      teacher: "Dr. Ramesh",
      year: "2nd Year",
      department: "CSE",
    },
    {
      id: 2,
      name: "Database Management Systems",
      code: "CSE202",
      teacher: "Prof. Kavya",
      year: "2nd Year",
      department: "CSE",
    },
    {
      id: 3,
      name: "Operating Systems",
      code: "CSE301",
      teacher: "Dr. Sandeep",
      year: "3rd Year",
      department: "CSE",
    },
    {
      id: 4,
      name: "Web Technologies",
      code: "CSE305",
      teacher: "Ms. Neha",
      year: "3rd Year",
      department: "CSE",
    },
    {
      id: 5,
      name: "Computer Networks",
      code: "CSE306",
      teacher: "Mr. Ajay",
      year: "3rd Year",
      department: "CSE",
    },
  ];

  return (
    <>
      <div className="bg-cyan-400 rounded-2xl m-4 p-5">
        <h2>My Courses</h2>
        <p>You are enrolled in {coursesData.length} courses this semester.</p>

        <div className="grid grid-cols-3 h-auto p-4 bg-amber-100 gap-4 m-4">
          {coursesData.map((item) => {
            return (
              <CourseCard
                key={item.id}
                name={item.name}
                code={item.code}
                teacher={item.teacher}
                year={item.year}
                department={item.department}
              ></CourseCard>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default Courses;
