import { motion } from "framer-motion";

const DashboardCard = ({
  title,
  value,
}) => {

  return (
    <motion.div

      whileHover={{ scale: 1.05 }}

      initial={{ opacity: 0, y: 30 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.4 }}

      className="bg-slate-800 p-6 rounded-2xl shadow-lg"
    >

      <h2 className="text-gray-400 text-lg">
        {title}
      </h2>

      <h1 className="text-4xl font-bold mt-3">
        {value}
      </h1>

    </motion.div>
  );
};

export default DashboardCard;