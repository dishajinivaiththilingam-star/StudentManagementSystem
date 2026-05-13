const activities = [
  "New student registered",
  "Attendance updated",
  "Result published",
  "Course added",
];

const RecentActivities = () => {

  return (
    <div className="bg-slate-800 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-6">
        Recent Activities
      </h2>

      <div className="space-y-4">

        {activities.map((activity, index) => (

          <div
            key={index}
            className="bg-slate-700 p-4 rounded-xl"
          >

            {activity}

          </div>

        ))}

      </div>

    </div>
  );
};

export default RecentActivities;