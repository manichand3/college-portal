const pendingAssignments = [
  { id: 1, subject: "DSA", title: "Assignment 3", dueDate: "25 Nov" },
  { id: 2, subject: "DBMS", title: "ER Diagram", dueDate: "27 Nov" },
  { id: 3, subject: "OS", title: "Process Scheduling", dueDate: "30 Nov" },
];
const submittedAssignments = [
  { id: 1, subject: "OS", title: "Process Management", submittedOn: "20 Nov" },
  { id: 2, subject: "Web Dev", title: "Portfolio UI", submittedOn: "18 Nov" },
];
function Assignments() {
  return (
    <div>
      <div>
        <h1 className="bg-emerald-400 text-2xl p-4 m-2 rounded-2xl">
          Assignments
        </h1>
        <p className="p-2 m-2">Track your pending and submitted assignments.</p>
      </div>
      <div>
        {pendingAssignments.map((item) => {
          return (
            <div
              key={item.id}
              className="grid grid-cols-3 p-2 gap-2 bg-amber-700 m-4"
            >
              <div className=" bg-amber-300 p-2 rounded-2xl">
                {item.subject}
              </div>
              <div className=" bg-amber-300 p-2 rounded-2xl">{item.title}</div>
              <div className=" bg-amber-300 p-2 rounded-2xl">
                {item.dueDate}
              </div>
            </div>
          );
        })}
      </div>
      <div>
        <h1 className="p-2 m-2 bg-fuchsia-400 rounded-2xl">
          [SUBMITTED ASSIGNMENTS CARD]
        </h1>
      </div>
      <div>
        {submittedAssignments.map((item) => {
          return (
            <div
              key={item.id}
              className="grid grid-cols-3 p-2 gap-2 bg-blue-400 m-4"
            >
              <div className=" bg-amber-100 p-2 rounded-2xl">
                {item.subject}
              </div>
              <div className=" bg-amber-100 p-2 rounded-2xl">{item.title}</div>
              <div className=" bg-amber-100 p-2 rounded-2xl">
                {item.submittedOn}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Assignments;
