import DashboardLayout from "../layouts/DashboardLayout";

import {
    FaUserGraduate,
    FaBook,
    FaClipboardCheck,
    FaPoll,
} from "react-icons/fa";

import { useEffect, useState } from "react";

import axios from "axios";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";


const Dashboard = () => {

    const [stats, setStats] = useState({

        totalStudents: 0,

        totalCourses: 0,

        totalAttendance: 0,

        totalResults: 0,

    });

    const pieData = [

    {
        name: "Students",
        value: stats.totalStudents,
    },

    {
        name: "Courses",
        value: stats.totalCourses,
    },

    {
        name: "Attendance",
        value: stats.totalAttendance,
    },

    {
        name: "Results",
        value: stats.totalResults,
    },

];

const barData = [

    {
        name: "Students",
        total: stats.totalStudents,
    },

    {
        name: "Courses",
        total: stats.totalCourses,
    },

    {
        name: "Attendance",
        total: stats.totalAttendance,
    },

    {
        name: "Results",
        total: stats.totalResults,
    },

];

const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#8B5CF6",
];


    // FETCH DASHBOARD DATA
    const fetchDashboardStats = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/dashboard"
            );

            setStats(res.data);

        } catch (error) {

            console.log(error);

        }
    };


    useEffect(() => {

        fetchDashboardStats();

    }, []);


    return (

        <DashboardLayout>

            {/* PAGE TITLE */}
            <div className="mb-10">

                <h1 className="text-4xl font-bold text-white">
                    Dashboard
                </h1>

                <p className="text-gray-400 mt-2">
                    Welcome to Student Management System
                </p>

            </div>


            {/* CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {/* STUDENTS */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-2xl shadow-lg">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-gray-200">
                                Total Students
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                {stats.totalStudents}
                            </h2>

                        </div>

                        <FaUserGraduate className="text-5xl text-white opacity-70" />

                    </div>

                </div>


                {/* COURSES */}
                <div className="bg-gradient-to-r from-green-600 to-green-800 p-6 rounded-2xl shadow-lg">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-gray-200">
                                Total Courses
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                {stats.totalCourses}
                            </h2>

                        </div>

                        <FaBook className="text-5xl text-white opacity-70" />

                    </div>

                </div>


                {/* ATTENDANCE */}
                <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-6 rounded-2xl shadow-lg">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-gray-200">
                                Attendance Records
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                {stats.totalAttendance}
                            </h2>

                        </div>

                        <FaClipboardCheck className="text-5xl text-white opacity-70" />

                    </div>

                </div>


                {/* RESULTS */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-700 p-6 rounded-2xl shadow-lg">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-gray-200">
                                Total Results
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                {stats.totalResults}
                            </h2>

                        </div>

                        <FaPoll className="text-5xl text-white opacity-70" />

                    </div>

                </div>

            </div>


{/* CHARTS */}
<div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

    {/* PIE CHART */}
    <div className="bg-slate-800 p-6 rounded-2xl">

        <h2 className="text-2xl font-bold mb-6">
            System Overview
        </h2>

        <div className="h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                    <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        dataKey="value"
                        label
                    >

                        {pieData.map((entry, index) => (

                            <Cell
                                key={index}
                                fill={
                                    COLORS[index % COLORS.length]
                                }
                            />

                        ))}

                    </Pie>

                    <Tooltip />

                </PieChart>

            </ResponsiveContainer>

        </div>

    </div>


    {/* BAR CHART */}
    <div className="bg-slate-800 p-6 rounded-2xl">

        <h2 className="text-2xl font-bold mb-6">
            Statistics Analytics
        </h2>

        <div className="h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

                <BarChart data={barData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="total"
                        fill="#3B82F6"
                        radius={[10, 10, 0, 0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    </div>

</div>





            {/* RECENT ACTIVITY */}
            <div className="bg-slate-800 p-8 rounded-2xl mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Recent Activity
                </h2>

                <div className="space-y-4">

                    <div className="bg-slate-700 p-4 rounded-xl">
                        New student admission completed
                    </div>

                    <div className="bg-slate-700 p-4 rounded-xl">
                        Attendance marked successfully
                    </div>

                    <div className="bg-slate-700 p-4 rounded-xl">
                        Results updated for Semester 1
                    </div>

                </div>

            </div>

        </DashboardLayout>
    );
};

export default Dashboard;