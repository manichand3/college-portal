function NavBar() {
  return (
    <>
      <div className="flex justify-between h-20 items-center bg-amber-700 p-8">
        <div>
          <p>CampusConnects</p>
        </div>
        <div>
          <nav>
            <ul className="flex gap-4 justify-center ">
              <li>Dashboard</li>
              <li>Courses </li>
              <li>Timetable </li>
              <li>Attendance </li>
              <li>Assignments </li>
              <li>Profile</li>
            </ul>
          </nav>
        </div>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
            M
          </button>

          <button className="px-3 py-1 rounded-full border border-slate-200 bg-white text-sm">
            Dark Mode
          </button>
        </div>
      </div>
    </>
  );
}

export default NavBar;
