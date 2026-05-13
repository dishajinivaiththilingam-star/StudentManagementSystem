import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Link } from "react-router-dom";


const StudentList = () => {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // FETCH STUDENTS
  const fetchStudents = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/students",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudents(response.data);

    } catch (error) {

      toast.error("Failed to fetch students");

    }
  };


  // DELETE STUDENT
  const deleteStudent = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/students/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Student Deleted");

      fetchStudents();

    } catch (error) {

      toast.error("Delete failed");

    }
  };


  useEffect(() => {

    fetchStudents();

  }, []);


  // FILTER
  const filteredStudents = students.filter((student) =>

    student.full_name
      ?.toLowerCase()
      .includes(search.toLowerCase())

    ||

    student.email
      ?.toLowerCase()
      .includes(search.toLowerCase())

  );


  const exportPDF = () => {

    const doc = new jsPDF();

    doc.text(
        "Student List Report",
        14,
        15
    );

    autoTable(doc, {

        head: [[

            "Student ID",

            "Name",

            "Email",

            "Phone",

            "Status",

        ]],

        body: filteredStudents.map(
            (student) => [

                student.student_id,

                student.full_name,

                student.email,

                student.phone,

                student.status,

            ]
        ),

    });

    doc.save(
        "students-report.pdf"
    );
};

const exportExcel = () => {

    const worksheet =
        XLSX.utils.json_to_sheet(

            filteredStudents.map(
                (student) => ({

                    StudentID:
                        student.student_id,

                    Name:
                        student.full_name,

                    Email:
                        student.email,

                    Phone:
                        student.phone,

                    Status:
                        student.status,

                })
            )
        );

    const workbook =
        XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(

        workbook,

        worksheet,

        "Students"
    );

    const excelBuffer =
        XLSX.write(workbook, {

            bookType: "xlsx",

            type: "array",

        });

    const data = new Blob(

        [excelBuffer],

        {

            type:
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",

        }
    );

    saveAs(
        data,
        "students-report.xlsx"
    );
};


  return (

    <DashboardLayout>

      <div className="bg-slate-800 p-8 rounded-2xl">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between gap-5 mb-8">

          <h1 className="text-3xl font-bold">
            Students List
          </h1>

        </div>


        <div className="mb-6">

          <input
            type="text"
            placeholder="Search students by name or email..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full md:w-[400px] bg-slate-700 p-4 rounded-xl outline-none"
          />

        </div>


<div className="flex justify-end mb-6">

    <button
        onClick={exportPDF}
        className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold"
    >
        Export PDF
    </button>


<button
    onClick={exportExcel}
    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold ml-4"
>
    Export Excel
</button>
</div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="bg-slate-700 text-left">

                <th className="p-4">ID</th>

                <th className="p-4">Name</th>

                <th className="p-4">Email</th>

                <th className="p-4">Phone</th>

                <th className="p-4">Gender</th>

                <th className="p-4">Status</th>

                <th className="p-4">Action</th>

              </tr>

            </thead>


            <tbody>

              {filteredStudents.map((student) => (

                <tr
                  key={student.id}
                  className="border-b border-slate-700"
                >

                  <td className="p-4">
                    {student.student_id}
                  </td>

                  <td className="p-4">
                    {student.full_name}
                  </td>

                  <td className="p-4">
                    {student.email}
                  </td>

                  <td className="p-4">
                    {student.phone}
                  </td>

                  <td className="p-4">
                    {student.gender}
                  </td>

                  <td className="p-4">

                    <span className="bg-green-600 px-3 py-1 rounded-full text-sm">

                      {student.status}

                    </span>

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => navigate(`/edit-student/${student.id}`)}
                      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg mr-3"
                    >
                      Edit
                    </button>

<Link
    to={`/student-profile/${student.id}`}
>

    <button
        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg mr-2"
    >
        View
    </button>

</Link>

                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default StudentList;