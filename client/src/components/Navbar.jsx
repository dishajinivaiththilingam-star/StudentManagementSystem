import { useEffect, useState } from "react";
import {
    FaMoon,
    FaSun,
} from "react-icons/fa";

const Navbar = () => {

    const admin = JSON.parse(
        localStorage.getItem("admin")
    );

    const [darkMode, setDarkMode] =
        useState(

            localStorage.getItem(
                "theme"
            ) === "dark"
        );


    // APPLY THEME
    useEffect(() => {

        if (darkMode) {

            document.documentElement.classList.add(
                "dark"
            );

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            document.documentElement.classList.remove(
                "dark"
            );

            localStorage.setItem(
                "theme",
                "light"
            );
        }

    }, [darkMode]);


    return (

        <div className="bg-white dark:bg-slate-800 shadow-lg p-5 rounded-xl flex justify-between items-center transition-all duration-300">

            {/* TITLE */}
            <h1 className="text-2xl font-bold text-black dark:text-white">

                Dashboard

            </h1>


            <div className="flex items-center gap-5">

                {/* THEME BUTTON */}
                <button
                    onClick={() =>
                        setDarkMode(
                            !darkMode
                        )
                    }
                    className="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 w-12 h-12 rounded-full flex items-center justify-center text-black dark:text-white text-lg transition-all duration-300"
                >

                    {darkMode ? (
                        <FaSun />
                    ) : (
                        <FaMoon />
                    )}

                </button>


                {/* ADMIN */}
                <div className="flex items-center gap-3">

                    {/* PROFILE ICON */}
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">

                        {admin?.name?.charAt(0)}

                    </div>


                    {/* ADMIN DETAILS */}
                    <div>

                        <p className="font-semibold text-black dark:text-white">

                            {admin?.name}

                        </p>

                        <p className="text-sm text-gray-500 dark:text-gray-400">

                            Admin

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Navbar;