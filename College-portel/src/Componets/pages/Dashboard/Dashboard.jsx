import AssignmentCard from "../../cards/AssignmentCard";
import ClassCard from "../../cards/ClassCard";
function Dashboard() {
  const classesData = [
    {
      id: 1,
      time: "9:00 AM – 10:00 AM",
      subject: "Data Structures",
      location: "Room 204",
    },
    {
      id: 2,
      time: "11:00 AM – 12:00 PM",
      subject: "DBMS",
      location: "Lab 3",
    },
    {
      id: 3,
      time: "2:00 PM – 3:00 PM",
      subject: "Web Development",
      location: "Room 101",
    },
  ];
  const assignmentsData = [
    {
      id: 1,
      subject: "DSA",
      title: "Assignment 3",
      dueDate: "25 Nov",
    },
    {
      id: 2,
      subject: "DBMS",
      title: "ER Diagram",
      dueDate: "27 Nov",
    },
    {
      id: 3,
      subject: "OS",
      title: "Process Scheduling",
      dueDate: "30 Nov",
    },
  ];

  return (
    <>
      <div className="flex flex-col p-2 gap-3 items-start h-auto py-4 pl-10 bg-amber-200 m-5 rounded-2xl">
        <h1>WELCOME BACK, MANICHAND RAVULA</h1>
        <h2>Here's a quick overview of your day.</h2>
      </div>
      <div className="flex flex-1 justify-around gap-4 m-5">
        <div className="p-4 rounded-2xl bg-orange-200 mb-2 flex-1">
          <h2 className="text-blue-600 text-2xl mb-2">Today’s Classes</h2>
          {classesData.map((item) => {
            return (
              <ClassCard
                key={item.id}
                subject={item.subject}
                time={item.time}
                location={item.location}
              ></ClassCard>
            );
          })}
        </div>
        <div className="p-4 rounded-2xl bg-orange-200 mb-2 flex-1">
          <h2 className="text-blue-600 text-2xl mb-2">Upcoming Assignments</h2>
          {assignmentsData.map((item) => {
            return (
              <AssignmentCard
                key={item.id}
                subject={item.subject}
                title={item.title}
                dueDate={item.dueDate}
              ></AssignmentCard>
            );
          })}
        </div>
        <div className="p-4 rounded-2xl bg-orange-200 mb-2 flex-1">
          <h2 className="text-blue-600 text-2xl">Announcements</h2>
          <p>College fest registrations open till 28 Nov</p>
          <p>Mid-term exams start from 5 Dec</p>
        </div>
      </div>
    </>
  );
}
export default Dashboard;
