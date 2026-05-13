import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaTrash, FaEdit } from "react-icons/fa";

const Courses = () => {

    // FORM DATA
    const [formData, setFormData] = useState({

        course_name: "",

        duration: "",

        semester: "",

        fees: "",

        description: "",

    });

    // COURSES
    const [courses, setCourses] = useState([]);

    // EDIT
    const [editingCourse, setEditingCourse] =
        useState(null);

    const [editData, setEditData] = useState({

        course_name: "",

        duration: "",

        semester: "",

        fees: "",

        description: "",

    });

    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });
    };

    // FETCH COURSES
    const fetchCourses = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5000/api/courses",

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setCourses(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    // LOAD COURSES
    useEffect(() => {

        fetchCourses();

    }, []);

    // ADD COURSE
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(

                "http://localhost:5000/api/courses",

                formData,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            fetchCourses();

            setFormData({

                course_name: "",

                duration: "",

                semester: "",

                fees: "",

                description: "",

            });

        } catch (error) {

            toast.error("Failed to add course");

        }
    };

    // DELETE COURSE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            const response = await axios.delete(

                `http://localhost:5000/api/courses/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            fetchCourses();

        } catch (error) {

            toast.error("Failed to delete");

        }
    };

    // OPEN EDIT
    const openEditModal = (course) => {

        setEditingCourse(course);

        setEditData({

            course_name: course.course_name,

            duration: course.duration,

            semester: course.semester,

            fees: course.fees,

            description: course.description,

        });
    };

    // HANDLE EDIT
    const handleEditChange = (e) => {

        setEditData({

            ...editData,

            [e.target.name]: e.target.value,

        });
    };

    // UPDATE COURSE
    const handleUpdate = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.put(

                `http://localhost:5000/api/courses/${editingCourse.id}`,

                editData,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            setEditingCourse(null);

            fetchCourses();

        } catch (error) {

            toast.error("Failed to update");

        }
    };

    return (

        <DashboardLayout>

            {/* FORM */}
            <div className="bg-slate-800 p-8 rounded-2xl">

                <h1 className="text-3xl font-bold mb-8">
                    Course Management
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >

                    <input
                        type="text"
                        name="course_name"
                        value={formData.course_name}
                        onChange={handleChange}
                        placeholder="Course Name"
                        className="bg-slate-700 p-4 rounded-xl outline-none"
                    />

                    <input
                        type="text"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="Duration"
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

                    <input
                        type="number"
                        name="fees"
                        value={formData.fees}
                        onChange={handleChange}
                        placeholder="Course Fees"
                        className="bg-slate-700 p-4 rounded-xl outline-none"
                    />

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Course Description"
                        rows="4"
                        className="bg-slate-700 p-4 rounded-xl outline-none md:col-span-2"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-semibold md:col-span-2"
                    >
                        Add Course
                    </button>

                </form>

            </div>

            {/* TABLE */}
            <div className="bg-slate-800 p-8 rounded-2xl mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Courses List
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="bg-slate-700 text-left">

                                <th className="p-4">
                                    Course
                                </th>

                                <th className="p-4">
                                    Duration
                                </th>

                                <th className="p-4">
                                    Semester
                                </th>

                                <th className="p-4">
                                    Fees
                                </th>

                                <th className="p-4">
                                    Action
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {courses.map((course) => (

                                <tr
                                    key={course.id}
                                    className="border-b border-slate-700"
                                >

                                    <td className="p-4">
                                        {course.course_name}
                                    </td>

                                    <td className="p-4">
                                        {course.duration}
                                    </td>

                                    <td className="p-4">
                                        {course.semester}
                                    </td>

                                    <td className="p-4">
                                        Rs. {course.fees}
                                    </td>

                                    <td className="p-4 flex gap-2">

                                        <button
                                            onClick={() =>
                                                openEditModal(course)
                                            }
                                            className="bg-blue-600 p-3 rounded-lg"
                                        >

                                            <FaEdit />

                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(course.id)
                                            }
                                            className="bg-red-600 p-3 rounded-lg"
                                        >

                                            <FaTrash />

                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* EDIT MODAL */}
            {editingCourse && (

                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

                    <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-lg">

                        <h2 className="text-2xl font-bold mb-6">
                            Edit Course
                        </h2>

                        <div className="space-y-5">

                            <input
                                type="text"
                                name="course_name"
                                value={editData.course_name}
                                onChange={handleEditChange}
                                placeholder="Course Name"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                name="duration"
                                value={editData.duration}
                                onChange={handleEditChange}
                                placeholder="Duration"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                name="semester"
                                value={editData.semester}
                                onChange={handleEditChange}
                                placeholder="Semester"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="number"
                                name="fees"
                                value={editData.fees}
                                onChange={handleEditChange}
                                placeholder="Fees"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <textarea
                                name="description"
                                value={editData.description}
                                onChange={handleEditChange}
                                placeholder="Description"
                                rows="4"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <div className="flex justify-end gap-3">

                                <button
                                    onClick={() =>
                                        setEditingCourse(null)
                                    }
                                    className="bg-gray-600 px-5 py-3 rounded-xl"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleUpdate}
                                    className="bg-blue-600 px-5 py-3 rounded-xl"
                                >
                                    Update
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </DashboardLayout>
    );
};

export default Courses;