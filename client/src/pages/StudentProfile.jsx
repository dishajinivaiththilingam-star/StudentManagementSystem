import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const StudentProfile = () => {

    const { id } = useParams();

    const [student, setStudent] =
        useState(null);

    // FETCH STUDENT
    const fetchStudent = async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            const res = await axios.get(

                `http://localhost:5000/api/students/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setStudent(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {

        fetchStudent();

    }, []);

   if (!student) {

    return (
        <DashboardLayout>
            <p>Loading...</p>
        </DashboardLayout>
    );
}

console.log(student);

    return (

        <DashboardLayout>

            <div className="bg-slate-800 p-8 rounded-2xl">

                <div className="flex flex-col md:flex-row gap-10 items-center">

                    {/* IMAGE */}
                   <img
    src={`http://localhost:5000/${student.profile_image}`}
    alt="student"
    className="w-52 h-52 rounded-2xl object-cover border-4 border-blue-500"
/>

                    {/* DETAILS */}
                    <div className="space-y-5">

                        <h1 className="text-5xl font-bold">
                            {student.full_name}
                        </h1>

                        <p className="text-xl">
                            <span className="font-bold">
                                Student ID:
                            </span>{" "}
                            {student.student_id}
                        </p>

                        <p className="text-xl">
                            <span className="font-bold">
                                Email:
                            </span>{" "}
                            {student.email}
                        </p>

                        <p className="text-xl">
                            <span className="font-bold">
                                Phone:
                            </span>{" "}
                            {student.phone}
                        </p>

                        <p className="text-xl">
                            <span className="font-bold">
                                Gender:
                            </span>{" "}
                            {student.gender}
                        </p>

                        <p className="text-xl">
                            <span className="font-bold">
                                Status:
                            </span>{" "}
                            {student.status}
                        </p>

                    </div>

                </div>

            </div>

        </DashboardLayout>
    );
};

export default StudentProfile;