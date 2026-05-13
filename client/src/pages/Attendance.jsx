import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Attendance = () => {

    const [students, setStudents] =
        useState([]);

    const [attendance, setAttendance] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("");

    const [formData, setFormData] =
        useState({

            student_id: "",

            subject: "",

            attendance_date: "",

            status: "",

        });


    // FETCH STUDENTS
    const fetchStudents = async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            const res = await axios.get(

                "http://localhost:5000/api/students",

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`,

                    },

                }
            );

            setStudents(res.data);

        } catch (error) {

            console.log(error);

        }
    };


    // FETCH ATTENDANCE
    const fetchAttendance =
        async () => {

            try {

                const res =
                    await axios.get(

                        "http://localhost:5000/api/attendance"
                    );

                setAttendance(
                    res.data
                );

            } catch (error) {

                console.log(error);

            }
        };


    useEffect(() => {

        fetchStudents();

        fetchAttendance();

    }, []);


    // HANDLE CHANGE
    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,

        });
    };


    // HANDLE SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(

                "http://localhost:5000/api/attendance",

                formData

            );

            toast.success(
                "Attendance Added Successfully"
            );

            fetchAttendance();

            setFormData({

                student_id: "",

                subject: "",

                attendance_date: "",

                status: "",

            });

        } catch (error) {

            console.log(error);

            toast.error(
                "Failed to add attendance"
            );

        }
    };


    // FILTER
    const filteredAttendance =
        attendance.filter((item) => {

            const searchMatch =

                item.Student?.full_name
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    );

            const statusMatch =

                statusFilter === "" ||

                item.status ===
                statusFilter;

            return (

                searchMatch &&
                statusMatch

            );
        });


    // DELETE
    const deleteAttendance =
        async (id) => {

            try {

                await axios.delete(

                    `http://localhost:5000/api/attendance/${id}`

                );

                toast.success(
                    "Attendance Deleted"
                );

                fetchAttendance();

            } catch (error) {

                console.log(error);

                toast.error(
                    "Failed to delete attendance"
                );

            }
        };

        const totalAttendance =
    attendance.length;

const totalPresent =
    attendance.filter(
        (item) =>
            item.status ===
            "Present"
    ).length;

const totalAbsent =
    attendance.filter(
        (item) =>
            item.status ===
            "Absent"
    ).length;

const attendancePercentage =
    totalAttendance > 0
        ? (
              (totalPresent /
                  totalAttendance) *
              100
          ).toFixed(1)
        : 0;

    return (

        <DashboardLayout>

            <div className="bg-slate-800 p-8 rounded-2xl">

                <h1 className="text-3xl font-bold mb-8">

                    Attendance Management

                </h1>

<div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">

    <div className="bg-blue-600 p-6 rounded-2xl">

        <h2 className="text-lg">
            Total Records
        </h2>

        <p className="text-3xl font-bold mt-2">

            {totalAttendance}

        </p>

    </div>

    <div className="bg-green-600 p-6 rounded-2xl">

        <h2 className="text-lg">
            Present
        </h2>

        <p className="text-3xl font-bold mt-2">

            {totalPresent}

        </p>

    </div>

    <div className="bg-red-600 p-6 rounded-2xl">

        <h2 className="text-lg">
            Absent
        </h2>

        <p className="text-3xl font-bold mt-2">

            {totalAbsent}

        </p>

    </div>

    <div className="bg-purple-600 p-6 rounded-2xl">

        <h2 className="text-lg">
            Attendance %
        </h2>

        <p className="text-3xl font-bold mt-2">

            {attendancePercentage}%

        </p>

    </div>

</div>




                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="grid md:grid-cols-2 gap-5"
                >

                    {/* STUDENT */}
                    <select
                        name="student_id"
                        value={
                            formData.student_id
                        }
                        onChange={
                            handleChange
                        }
                        className="bg-slate-700 p-4 rounded-xl"
                    >

                        <option value="">
                            Select Student
                        </option>

                        {students.map(
                            (student) => (

                                <option
                                    key={student.id}
                                    value={
                                        student.id
                                    }
                                >

                                    {
                                        student.full_name
                                    }

                                </option>
                            )
                        )}

                    </select>


                    {/* SUBJECT */}
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={
                            formData.subject
                        }
                        onChange={
                            handleChange
                        }
                        className="bg-slate-700 p-4 rounded-xl"
                    />


                    {/* DATE */}
                    <input
                        type="date"
                        name="attendance_date"
                        value={
                            formData.attendance_date
                        }
                        onChange={
                            handleChange
                        }
                        className="bg-slate-700 p-4 rounded-xl"
                    />


                    {/* STATUS */}
                    <select
                        name="status"
                        value={
                            formData.status
                        }
                        onChange={
                            handleChange
                        }
                        className="bg-slate-700 p-4 rounded-xl"
                    >

                        <option value="">
                            Select Status
                        </option>

                        <option value="Present">
                            Present
                        </option>

                        <option value="Absent">
                            Absent
                        </option>

                    </select>


                    {/* BUTTON */}
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-semibold"
                    >

                        Save Attendance

                    </button>

                </form>


                {/* FILTERS */}
                <div className="flex flex-col md:flex-row gap-4 mb-6 mt-8">

                    <input
                        type="text"
                        placeholder="Search Student"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="bg-slate-700 p-4 rounded-xl outline-none"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(
                                e.target.value
                            )
                        }
                        className="bg-slate-700 p-4 rounded-xl outline-none"
                    >

                        <option value="">
                            All Status
                        </option>

                        <option value="Present">
                            Present
                        </option>

                        <option value="Absent">
                            Absent
                        </option>

                    </select>

                </div>


                {/* TABLE */}
                <div className="mt-10 overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-slate-700">

                            <tr>

                                <th className="p-4">
                                    Student ID
                                </th>

                                <th className="p-4">
                                    Student Name
                                </th>

                                <th className="p-4">
                                    Subject
                                </th>

                                <th className="p-4">
                                    Date
                                </th>

                                <th className="p-4">
                                    Status
                                </th>

                                <th className="p-4">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredAttendance.map(
                                (item) => (

                                    <tr
                                        key={item.id}
                                        className="border-b border-slate-700"
                                    >

                                        <td className="p-4">

                                            {
                                                item.Student
                                                    ?.student_id
                                            }

                                        </td>

                                        <td className="p-4">

                                            {
                                                item.Student
                                                    ?.full_name
                                            }

                                        </td>

                                        <td className="p-4">

                                            {
                                                item.subject
                                            }

                                        </td>

                                        <td className="p-4">

                                            {
                                                item.attendance_date
                                            }

                                        </td>

                                        <td className="p-4">

                                            {
                                                item.status
                                            }

                                        </td>

                                        <td className="p-4">

                                            <button
                                                onClick={() =>
                                                    deleteAttendance(
                                                        item.id
                                                    )
                                                }
                                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>
                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </DashboardLayout>
    );
};

export default Attendance;