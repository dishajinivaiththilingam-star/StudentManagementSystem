import {
  FaUserGraduate,
  FaBook,
  FaClipboardCheck,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaPoll } from "react-icons/fa";
import { FaBell } from "react-icons/fa";



const Sidebar = () => {

  return (
    <div className="w-[250px] h-screen bg-slate-800 p-5 fixed left-0 top-0">

      <h1 className="text-2xl font-bold text-white mb-10">
        SMS Admin
      </h1>


      <ul className="space-y-4">

        <Link to="/dashboard">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaChartBar />

            Dashboard

          </li>

        </Link>
        <Link to="/students">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaUserGraduate />

            Students

          </li>

        </Link>


        <Link to="/student-list">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaUserGraduate />

            Student List

          </li>

        </Link>

        <Link to="/courses">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaBook />

            Courses

          </li>

        </Link>

        <Link to="/attendance">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaClipboardCheck />

            Attendance

          </li>

        </Link>

        <Link to="/results">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaPoll />

            Results

          </li>

        </Link>


        <Link to="/notifications">

          <li className="flex items-center gap-3 hover:bg-slate-700 p-3 rounded cursor-pointer">

            <FaBell />

            Notifications

          </li>

        </Link>

      </ul>


      <button
        onClick={() => {

          localStorage.removeItem("token");

          window.location.href = "/";

        }}
        className="absolute bottom-10 flex items-center gap-3 bg-red-600 px-4 py-2 rounded"
      >

        <FaSignOutAlt />

        Logout

      </button>

    </div>
  );
};

export default Sidebar;