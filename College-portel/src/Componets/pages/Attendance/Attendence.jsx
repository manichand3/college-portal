const attendanceData = [
  { id: 1, subject: "Data Structures", percentage: 82 },
  { id: 2, subject: "DBMS", percentage: 68 },
  { id: 3, subject: "Operating Systems", percentage: 91 },
  { id: 4, subject: "Web Development", percentage: 75 },
  { id: 5, subject: "Computer Networks", percentage: 80 },
];

function Attendance() {
  const total = attendanceData.reduce((sum, item) => sum + item.percentage, 0);
  const overall = Math.round(total / attendanceData.length);

  const getStatus = (percent) => {
    if (percent >= 90)
      return { label: "Excellent", className: "text-green-700" };
    if (percent >= 75) return { label: "Good", className: "text-green-600" };
    if (percent >= 60)
      return { label: "Warning", className: "text-orange-600" };
    if (percent < 60) return { label: "Critical", className: "text-red-700" };
  };
  let overAllStatus = getStatus(overall);
  return (
    <>
      <div>
        <div>
          <h1>Attendance Overview:{overAllStatus.label}</h1>
          <p>Overall attendance:{overall}%</p>
        </div>
        <div className="grid grid-cols-3 gap-6 bg-amber-300 p-5 mb-0.5">
          <div>Subject</div>
          <div>Attendance</div>
          <div>Status</div>
        </div>
        {attendanceData.map((item) => {
          const status = getStatus(item.percentage);
          return (
            <div key={item.id} className="grid grid-cols-3 gap-6 p-2 mb-0.5">
              <div>{item.subject}</div>
              <div>{item.percentage}%</div>
              <div className={`${status.className}`}>{status.label}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Attendance;
