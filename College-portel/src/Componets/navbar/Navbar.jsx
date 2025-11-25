import { Link, NavLink } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "../../main";

function NavBar() {
  const theme = useContext(ThemeContext);
  console.log(theme);
  return (
    <>
      <div className="flex justify-between h-20 items-center bg-amber-700 p-8">
        <div>
          <p className="font-bold text-xl">CampusConnect</p>
        </div>

        <div>
          <nav>
            <ul className="flex gap-4 justify-center items-center">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-900 font-semibold border-blue-900 bg-amber-50 p-2 rounded-2xl m-2"
                    : ""
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/courses"
                className={({ isActive }) => {
                  return isActive
                    ? "text-blue-900 font-semibold border-blue-900 bg-amber-50 p-2 rounded-2xl m-2"
                    : " ";
                }}
              >
                Courses
              </NavLink>

              <NavLink
                to="/attendance"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-900 font-semibold bg-amber-50 p-2 rounded-2xl"
                    : ""
                }
              >
                attendance
              </NavLink>

              <NavLink
                to="/timetable"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-900 font-semibold bg-amber-50 p-2 rounded-2xl"
                    : ""
                }
              >
                timetable
              </NavLink>

              <NavLink
                to="/assignments"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-900 font-semibold bg-amber-50 p-2 rounded-2xl"
                    : ""
                }
              >
                assignments
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-900 font-semibold bg-amber-50 p-2 rounded-2xl"
                    : ""
                }
              >
                profile
              </NavLink>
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
