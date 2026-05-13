
import DashboardLayout from "../layouts/DashboardLayout";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { FaTrash, FaEdit } from "react-icons/fa";

const Students = () => {

    // FORM DATA
    const [formData, setFormData] = useState({

        student_id: "",

        full_name: "",

        email: "",

        phone: "",

        gender: "",

        dob: "",

        address: "",

        course_id: "",

        status: "",

    });

    // IMAGE
    const [image, setImage] = useState(null);

    // STUDENTS
    const [students, setStudents] = useState([]);

    // EDIT STATES
    const [editingStudent, setEditingStudent] =
        useState(null);

    const [editData, setEditData] = useState({

        full_name: "",

        email: "",

        phone: "",

        status: "",

    });

    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });
    };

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

            console.log(error);

        }
    };

    // LOAD STUDENTS
    useEffect(() => {

        fetchStudents();

    }, []);

    // HANDLE SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const data = new FormData();

            Object.keys(formData).forEach((key) => {

                data.append(key, formData[key]);

            });

            // IMAGE
            if (image) {

                data.append(
                    "profile_image",
                    image
                );
            }

            // API
            const response = await axios.post(
                "http://localhost:5000/api/students",
                data,
                {
                    headers: {

                        Authorization: `Bearer ${token}`,

                        "Content-Type":
                            "multipart/form-data",

                    },
                }
            );

            toast.success(response.data.message);

            // REFRESH TABLE
            fetchStudents();

            // RESET
            setFormData({

                student_id: "",

                full_name: "",

                email: "",

                phone: "",

                gender: "",

                dob: "",

                address: "",

                course_id: "",

                status: "",

            });

            setImage(null);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to add student"
            );
        }
    };

    // DELETE STUDENT
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            const response = await axios.delete(
                `http://localhost:5000/api/students/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            fetchStudents();

        } catch (error) {

            toast.error("Failed to delete student");

        }
    };

    // OPEN EDIT MODAL
    const openEditModal = (student) => {

        setEditingStudent(student);

        setEditData({

            full_name: student.full_name,

            email: student.email,

            phone: student.phone,

            status: student.status,

        });
    };

    // HANDLE EDIT INPUT
    const handleEditChange = (e) => {

        setEditData({

            ...editData,

            [e.target.name]: e.target.value,

        });
    };

    // UPDATE STUDENT
    const handleUpdate = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.put(

                `http://localhost:5000/api/students/${editingStudent.id}`,

                editData,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            setEditingStudent(null);

            fetchStudents();

        } catch (error) {

            toast.error("Failed to update student");

        }
    };

    return (

        <DashboardLayout>

            {/* FORM SECTION */}
            <div className="bg-slate-800 p-8 rounded-2xl">

                {/* TITLE */}
                <div className="flex justify-between items-center mb-10">

                    <div>

                        <h1 className="text-3xl font-bold">
                            Student Admission Form
                        </h1>

                        <p className="text-gray-400 mt-2">
                            Add New Student Details
                        </p>

                    </div>

                    {/* IMAGE PREVIEW */}
                    <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-dashed border-gray-500">

                        {image ? (

                            <img
                                src={URL.createObjectURL(image)}
                                alt="preview"
                                className="w-full h-full object-cover"
                            />

                        ) : (

                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                Upload Photo
                            </div>

                        )}

                    </div>

                </div>

                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-10"
                >

                    {/* PERSONAL DETAILS */}
                    <div>

                        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-3">
                            Personal Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <input
                                type="text"
                                name="student_id"
                                value={formData.student_id}
                                onChange={handleChange}
                                placeholder="Student ID"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Full Name"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email Address"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone Number"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            >

                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                            </select>

                            <input
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                // placeholder="Date of Birth"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                        </div>

                    </div>

                    {/* ADDRESS */}
                    <div>

                        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-3">
                            Address Details
                        </h2>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter Address"
                            rows="4"
                            className="bg-slate-700 p-4 rounded-xl outline-none w-full"
                        />

                    </div>

                    {/* COURSE DETAILS */}
                    <div>

                        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-3">
                            Course Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <select
                                name="course_id"
                                value={formData.course_id}
                                onChange={handleChange}
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            >

                                <option value="">
                                    Select Course
                                </option>

                                <option value="1">
                                    Web Development
                                </option>

                                <option value="2">
                                    Graphic Designing
                                </option>

                                <option value="3">
                                    Computer Application
                                </option>

                            </select>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            >

                                <option value="">
                                    Select Status
                                </option>

                                <option value="active">
                                    Active
                                </option>

                                <option value="inactive">
                                    Inactive
                                </option>

                            </select>

                        </div>

                    </div>

                    {/* EDUCATION DETAILS */}
                    <div>

                        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-3">
                            Education Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <input
                                type="text"
                                placeholder="School Name"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                placeholder="Highest Qualification"
                                className="bg-slate-700 p-4 rounded-xl outline-none"
                            />

                        </div>

                    </div>

                    {/* IMAGE INPUT */}
                    <div>

                        <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-3">
                            Profile Photo
                        </h2>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setImage(
                                    e.target.files[0]
                                )
                            }
                            className="bg-slate-700 p-4 rounded-xl outline-none w-full"
                        />

                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="flex justify-end">

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold"
                        >
                            Save Student
                        </button>

                    </div>

                </form>

            </div>

            {/* STUDENTS TABLE */}
            <div className="bg-slate-800 p-8 rounded-2xl mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Students List
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="bg-slate-700 text-left">

                                <th className="p-4">
                                    Photo
                                </th>

                                <th className="p-4">
                                    Student ID
                                </th>

                                <th className="p-4">
                                    Name
                                </th>

                                <th className="p-4">
                                    Email
                                </th>

                                <th className="p-4">
                                    Phone
                                </th>

                                <th className="p-4">
                                    Status
                                </th>

                                <th className="p-4">
                                    Action
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr
                                    key={student.id}
                                    className="border-b border-slate-700"
                                >

                                    {/* IMAGE */}
                                    <td className="p-4">

                                        {student.profile_image ? (

                                            <img
                                                src={`http://localhost:5000/uploads/${student.profile_image}`}
                                                alt="student"
                                                className="w-14 h-14 rounded-full object-cover"
                                            />

                                        ) : (

                                            "No Image"

                                        )}

                                    </td>

                                    {/* ID */}
                                    <td className="p-4">
                                        {student.student_id}
                                    </td>

                                    {/* NAME */}
                                    <td className="p-4">
                                        {student.full_name}
                                    </td>

                                    {/* EMAIL */}
                                    <td className="p-4">
                                        {student.email}
                                    </td>

                                    {/* PHONE */}
                                    <td className="p-4">
                                        {student.phone}
                                    </td>

                                    {/* STATUS */}
                                    <td className="p-4">

                                        <span className="bg-green-600 px-3 py-1 rounded-full text-sm">

                                            {student.status}

                                        </span>

                                    </td>

                                    {/* ACTION */}
                                    <td className="p-4 flex gap-2">

                                        {/* EDIT */}
                                        <button
                                            onClick={() =>
                                                openEditModal(student)
                                            }
                                            className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
                                        >

                                            <FaEdit />

                                        </button>

                                        {/* DELETE */}
                                        <button
                                            onClick={() =>
                                                handleDelete(student.id)
                                            }
                                            className="bg-red-600 hover:bg-red-700 p-3 rounded-lg"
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
            {editingStudent && (

                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

                    <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-lg">

                        <h2 className="text-2xl font-bold mb-6">
                            Edit Student
                        </h2>

                        <div className="space-y-5">

                            <input
                                type="text"
                                name="full_name"
                                value={editData.full_name}
                                onChange={handleEditChange}
                                placeholder="Full Name"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="email"
                                name="email"
                                value={editData.email}
                                onChange={handleEditChange}
                                placeholder="Email"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <input
                                type="text"
                                name="phone"
                                value={editData.phone}
                                onChange={handleEditChange}
                                placeholder="Phone"
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            />

                            <select
                                name="status"
                                value={editData.status}
                                onChange={handleEditChange}
                                className="w-full bg-slate-700 p-4 rounded-xl outline-none"
                            >

                                <option value="active">
                                    Active
                                </option>

                                <option value="inactive">
                                    Inactive
                                </option>

                            </select>

                            <div className="flex justify-end gap-3">

                                <button
                                    onClick={() =>
                                        setEditingStudent(null)
                                    }
                                    className="bg-gray-600 px-5 py-3 rounded-xl"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleUpdate}
                                    className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl"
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

export default Students;