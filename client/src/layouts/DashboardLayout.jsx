import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const DashboardLayout = ({
    children,
}) => {

    return (

        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition-all duration-300">

            {/* SIDEBAR */}
            <Sidebar />

            {/* MAIN CONTENT */}
            <div className="ml-[250px] p-6">

                <Navbar />

                <div className="mt-6">

                    {children}

                </div>

            </div>

        </div>
    );
};

export default DashboardLayout;