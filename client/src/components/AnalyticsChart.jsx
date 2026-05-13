import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    month: "Jan",
    students: 40,
  },
  {
    month: "Feb",
    students: 60,
  },
  {
    month: "Mar",
    students: 80,
  },
  {
    month: "Apr",
    students: 120,
  },
  {
    month: "May",
    students: 150,
  },
];

const AnalyticsChart = () => {

  return (
    <div className="bg-slate-800 p-6 rounded-2xl mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Student Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="students"
            fill="#2563eb"
            radius={[10, 10, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
};

export default AnalyticsChart;