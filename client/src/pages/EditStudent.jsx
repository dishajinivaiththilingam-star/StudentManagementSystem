import DashboardLayout from "../layouts/DashboardLayout";

import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

const EditStudent = () => {

  const navigate = useNavigate();

  const { id } = useParams();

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


  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });
  };


  // FETCH SINGLE STUDENT
  const fetchStudent = async () => {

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

      const student = response.data.find(
        (s) => s.id == id
      );

      if (student) {

        setFormData(student);
      }

    } catch (error) {

      toast.error("Failed to load student");

    }
  };


  // UPDATE STUDENT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const response = await axios.put(
        `http://localhost:5000/api/students/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message);

      navigate("/student-list");

    } catch (error) {

      toast.error("Update failed");

    }
  };


  useEffect(() => {

    fetchStudent();

  }, []);


  return (

    <DashboardLayout>

      <div className="bg-slate-800 p-8 rounded-2xl">

        <h1 className="text-3xl font-bold mb-8">
          Edit Student
        </h1>


        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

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
            placeholder="Email"
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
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
            className="bg-slate-700 p-4 rounded-xl outline-none"
          />


          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="bg-slate-700 p-4 rounded-xl outline-none md:col-span-2"
          />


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


          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 p-4 rounded-xl md:col-span-2"
          >
            Update Student
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
};

export default EditStudent;