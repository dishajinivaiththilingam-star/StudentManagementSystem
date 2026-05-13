import DashboardLayout from "../layouts/DashboardLayout";

import { useEffect, useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";


const Results = () => {

  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);
  const [editingResult, setEditingResult] = useState(null);
  const [editData, setEditData] = useState({

    subject: "",

    marks: "",

    grade: "",

    gpa: "",

    semester: "",

  });
  const [semesterFilter, setSemesterFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [formData, setFormData] = useState({

    student_id: "",

    subject: "",

    marks: "",

    grade: "",

    gpa: "",

    semester: "",

  });


  const fetchStudents = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(

        "http://localhost:5000/api/students",

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudents(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  // FETCH RESULTS
  const fetchResults = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/results"
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    fetchStudents();

    fetchResults();

  }, []);


  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });
  };


  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://localhost:5000/api/results",

        formData

      );

      toast.success("Result Added");

      fetchResults();

      setFormData({

        student_id: "",

        subject: "",

        marks: "",

        grade: "",

        gpa: "",

        semester: "",

      });

    } catch (error) {

      console.log(error);

      toast.error("Failed to add result");

    }
  };

  const filteredResults = results.filter((result) => {

    const semesterMatch =
      semesterFilter === "" ||

      result.semester
        ?.toLowerCase()
        .includes(
          semesterFilter.toLowerCase()
        );

    const subjectMatch =
      subjectFilter === "" ||

      result.subject
        ?.toLowerCase()
        .includes(
          subjectFilter.toLowerCase()
        );

    return (
      semesterMatch &&
      subjectMatch
    );
  });


  const deleteResult = async (id) => {

    try {

      await axios.delete(

        `http://localhost:5000/api/results/${id}`

      );

      toast.success(
        "Result Deleted Successfully"
      );

      fetchResults();

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to delete result"
      );

    }
  };

  const handleEditClick = (result) => {

    setEditingResult(result);

    setEditData({

      subject: result.subject,

      marks: result.marks,

      grade: result.grade,

      gpa: result.gpa,

      semester: result.semester,

    });
  };

  const updateResult = async () => {

    try {

      await axios.put(

        `http://localhost:5000/api/results/${editingResult.id}`,

        editData

      );

      toast.success(
        "Result Updated Successfully"
      );

      setEditingResult(null);

      fetchResults();

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to update result"
      );

    }
  };




  return (

    <DashboardLayout>

      <div className="bg-slate-800 p-8 rounded-2xl">

        <h1 className="text-3xl font-bold mb-8">
          Result Management
        </h1>


        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10"
        >

          <select
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            className="bg-slate-700 p-4 rounded-xl outline-none"
          >

            <option value="">
              Select Student
            </option>

            {students.map((student) => (

              <option
                key={student.id}
                value={student.id}
              >
                {student.full_name}
              </option>

            ))}

          </select>


          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <input
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            placeholder="Marks"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            placeholder="Grade"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <input
            type="text"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            placeholder="GPA"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <input
            type="text"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            placeholder="Semester"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 p-4 rounded-xl"
          >
            Add Result
          </button>

        </form>

        {/* FILTERS */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">

          <input
            type="text"
            placeholder="Filter by Semester"
            value={semesterFilter}
            onChange={(e) =>
              setSemesterFilter(
                e.target.value
              )
            }
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />

          <input
            type="text"
            placeholder="Filter by Subject"
            value={subjectFilter}
            onChange={(e) =>
              setSubjectFilter(
                e.target.value
              )
            }
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />

        </div>



        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-700">

              <tr>

                <th className="p-4">
                  Student
                </th>

                <th className="p-4">
                  Subject
                </th>

                <th className="p-4">
                  Marks
                </th>

                <th className="p-4">
                  Grade
                </th>

                <th className="p-4">
                  GPA
                </th>

                <th className="p-4">
                  Semester
                </th>

                <th className="p-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredResults.map((result) => {

                const student =
                  students.find(
                    (s) =>
                      s.id ===
                      result.student_id
                  );

                return (

                  <tr
                    key={result.id}
                    className="border-b border-slate-700"
                  >

                    <td className="p-4">
                      {student
                        ? student.full_name
                        : "N/A"}
                    </td>

                    <td className="p-4">
                      {result.subject}
                    </td>

                    <td className="p-4">
                      {result.marks}
                    </td>

                    <td className="p-4">
                      {result.grade}
                    </td>

                    <td className="p-4">
                      {result.gpa}
                    </td>

                    <td className="p-4">
                      {result.semester}
                    </td>

                    <td className="p-4">


                      <button
                        onClick={() =>
                          handleEditClick(result)
                        }
                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg mr-2"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteResult(result.id)
                        }
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </td>



                  </tr>

                );
              })}

            </tbody>

          </table>

        </div>

      </div>


      {editingResult && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

          <div className="bg-slate-800 p-8 rounded-2xl w-[500px]">

            <h2 className="text-2xl font-bold mb-6">
              Edit Result
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Subject"
                value={editData.subject}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    subject:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
              />

              <input
                type="number"
                placeholder="Marks"
                value={editData.marks}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    marks:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
              />

              <input
                type="text"
                placeholder="Grade"
                value={editData.grade}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    grade:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
              />

              <input
                type="text"
                placeholder="GPA"
                value={editData.gpa}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    gpa:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
              />

              <input
                type="text"
                placeholder="Semester"
                value={editData.semester}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    semester:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
              />

              <div className="flex gap-4 pt-4">

                <button
                  onClick={updateResult}
                  className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl"
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    setEditingResult(
                      null
                    )
                  }
                  className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl"
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
};

export default Results;