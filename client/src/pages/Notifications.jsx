import DashboardLayout from "../layouts/DashboardLayout";

import { useEffect, useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";

import {
    FaBell,
    FaTrash,
} from "react-icons/fa";

const Notifications = () => {

    const [notifications, setNotifications] =
        useState([]);

    const [formData, setFormData] =
        useState({

            title: "",

            message: "",

            type: "",

        });


    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value,

        });
    };


    // FETCH NOTIFICATIONS
    const fetchNotifications =
        async () => {

            try {

                const token =
                    localStorage.getItem(
                        "token"
                    );

                const response =
                    await axios.get(

                        "http://localhost:5000/api/notifications",

                        {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }
                    );

                setNotifications(
                    response.data
                );

            } catch (error) {

                console.log(error);

                toast.error(
                    "Failed to fetch notifications"
                );
            }
        };


    // SEND NOTIFICATION
    const handleSubmit =
        async (e) => {

            e.preventDefault();

            try {

                const token =
                    localStorage.getItem(
                        "token"
                    );

                const response =
                    await axios.post(

                        "http://localhost:5000/api/notifications",

                        formData,

                        {
                            headers: {
                                Authorization: `Bearer ${token}`,
                            },
                        }
                    );

                toast.success(
                    response.data.message
                );

                fetchNotifications();

                setFormData({

                    title: "",

                    message: "",

                    type: "",

                });

            } catch (error) {

                console.log(error);

                toast.error(
                    "Failed to send notification"
                );
            }
        };


    // DELETE NOTIFICATION
    const deleteNotification =
        async (id) => {

            try {

                const token =
                    localStorage.getItem(
                        "token"
                    );

                await axios.delete(

                    `http://localhost:5000/api/notifications/${id}`,

                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                toast.success(
                    "Notification Deleted"
                );

                fetchNotifications();

            } catch (error) {

                console.log(error);

                toast.error(
                    "Failed to delete notification"
                );
            }
        };


    useEffect(() => {

        fetchNotifications();

    }, []);


    return (

        <DashboardLayout>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg transition-all duration-300">

                {/* TITLE */}
                <div className="flex items-center gap-3 mb-8">

                    <FaBell className="text-3xl text-blue-600" />

                    <h1 className="text-3xl font-bold text-black dark:text-white">

                        Notification Management

                    </h1>

                </div>


                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 mb-10"
                >

                    {/* TITLE */}
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Notification Title"
                        className="w-full bg-slate-200 dark:bg-slate-700 text-black dark:text-white p-4 rounded-xl outline-none"
                    />


                    {/* MESSAGE */}
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Notification Message"
                        rows="5"
                        className="w-full bg-slate-200 dark:bg-slate-700 text-black dark:text-white p-4 rounded-xl outline-none"
                    />


                    {/* TYPE */}
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full bg-slate-200 dark:bg-slate-700 text-black dark:text-white p-4 rounded-xl outline-none"
                    >

                        <option value="">
                            Select Type
                        </option>

                        <option value="Announcement">
                            Announcement
                        </option>

                        <option value="Attendance Alert">
                            Attendance Alert
                        </option>

                        <option value="Result Notification">
                            Result Notification
                        </option>

                    </select>


                    {/* BUTTON */}
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-xl text-white font-semibold transition-all duration-300"
                    >

                        Send Notification

                    </button>

                </form>


                {/* NOTIFICATION LIST */}
                <div className="space-y-5">

                    {notifications.map(
                        (item) => (

                            <div
                                key={item.id}
                                className="bg-slate-200 dark:bg-slate-700 p-5 rounded-xl transition-all duration-300"
                            >

                                <div className="flex items-center justify-between mb-3">

                                    <div>

                                        <h2 className="text-xl font-bold text-black dark:text-white">

                                            {item.title}

                                        </h2>

                                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm inline-block mt-2">

                                            {item.type}

                                        </span>

                                    </div>


                                    {/* DELETE BUTTON */}
                                    <button
                                        onClick={() =>
                                            deleteNotification(
                                                item.id
                                            )
                                        }
                                        className="bg-red-600 hover:bg-red-700 p-3 rounded-lg text-white transition-all duration-300"
                                    >

                                        <FaTrash />

                                    </button>

                                </div>


                                <p className="text-gray-700 dark:text-gray-300">

                                    {item.message}

                                </p>

                            </div>
                        )
                    )}

                </div>

            </div>

        </DashboardLayout>
    );
};

export default Notifications;