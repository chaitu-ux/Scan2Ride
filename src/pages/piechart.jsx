// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
// import styles from "./piechart.module.css";

// const data = [
//   { name: "Active Buses", value: 14 },
//   { name: "Inactive Buses", value: 6 },
//   { name: "Maintenance", value: 3 },
// ];

// const COLORS = ["#00C49F", "#FF8042", "#FFBB28"];

// const LiveBusPieChart = () => {
//   return (
//     <div className={styles.dashboard}>
//       <h1 className={styles.title}></h1>
//       <div className={styles.chartSection}>
//         <h2 className={styles.chartTitle}>Live Bus Status</h2>
//         <PieChart width={400} height={300}>
//           <Pie
//             data={data}
//             cx="50%"
//             cy="50%"
//             labelLine={false}
//             label={({ name, percent }) =>
//               `${name}: ${(percent * 100).toFixed(0)}%`
//             }
//             outerRadius={100}
//             fill="#8884d8"
//             dataKey="value"
//           >
//             {data.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={COLORS[index]} />
//             ))}
//           </Pie>
//           <Tooltip />
//           <Legend />
//         </PieChart>
//       </div>
//     </div>
//   );
// };

// export default LiveBusPieChart;
// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
// import styles from "./piechart.module.css";

// // Data values (Availability kept as 1 to render visibly)
// const data = [
//   { name: "Availability", value: 1 },
//   { name: "Required", value: 12 },
//   { name: "Loaded", value: 8 },
// ];

// const COLORS = ["#00C49F", "#FFBB28", "#FF4C4C"]; // Green, Yellow, Red

// // Tooltip displays only name and value
// const CustomTooltip = ({ active, payload }) => {
//   if (active && payload && payload.length) {
//     const { name, value } = payload[0];

//     // Logic retained internally
//     let logicNote = "";
//     if (name === "Availability") {
//       logicNote = "Currently available.";
//     } else if (name === "Required") {
//       logicNote = "Between 10 and 18 buses needed.";
//     } else if (name === "Loaded") {
//       logicNote = "Overloaded beyond 18 buses.";
//     }

//     // Only showing name and value in UI
//     return (
//       <div className={styles.tooltip}>
//         <p><strong>{name}: {value}</strong></p>
//       </div>
//     );
//   }

//   return null;
// };

// const LiveBusPieChart = () => {
//   return (
//     <div className={styles.dashboard}>
//       <h1 className={styles.title}>🚌 Scan2Ride Dashboard</h1>
//       <div className={styles.chartSection}>
//         <h2 className={styles.chartTitle}>Live Bus Status</h2>
//         <PieChart width={400} height={300}>
//           <Pie
//             data={data}
//             cx="50%"
//             cy="50%"
//             labelLine={false}
//             label={({ name, percent }) =>
//               `${name}: ${(percent * 100).toFixed(0)}%`
//             }
//             outerRadius={100}
//             fill="#8884d8"
//             dataKey="value"
//           >
//             {data.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={COLORS[index]} />
//             ))}
//           </Pie>
//           <Tooltip content={<CustomTooltip />} />
//           <Legend />
//         </PieChart>
//       </div>
//     </div>
//   );
// };

// export default LiveBusPieChart;

// import React from "react";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
// import styles from "./piechart.module.css";

// // Static base values for the chart
// const data = [
//   { name: "Availability", value: 5 },
//   { name: "Required", value: 10 },
//   { name: "Loaded", value: 7 },
// ];

// // Define fixed colors
// const COLORS = ["#00C49F", "#FFBB28", "#FF4C4C"];

// // Generate a random number based on the category
// const getRandomValue = (name) => {
//   switch (name) {
//     case "Availability":
//       return Math.floor(Math.random() * 10); // 0–9
//     case "Required":
//       return Math.floor(Math.random() * 9) + 10; // 10–18
//     case "Loaded":
//       return Math.floor(Math.random() * 10) + 19; // 19–28
//     default:
//       return 0;
//   }
// };

// // Tooltip shows dynamic random number on hover
// const CustomTooltip = ({ active, payload }) => {
//   if (active && payload && payload.length) {
//     const { name } = payload[0];
//     const randomValue = getRandomValue(name);

//     return (
//       <div className={styles.tooltip}>
//         <p><strong>{name}: {randomValue}</strong></p>
//       </div>
//     );
//   }

//   return null;
// };

// const LiveBusPieChart = () => {
//   return (
//     <div className={styles.dashboard}>
//       <h1 className={styles.title}>🚌 Scan2Ride Dashboard</h1>
//       <div className={styles.chartSection}>
//         <h2 className={styles.chartTitle}>Live Bus Status</h2>
//         <PieChart width={400} height={300}>
//           <Pie
//             data={data}
//             cx="50%"
//             cy="50%"
//             labelLine={false}
//             label={({ name, percent }) =>
//               `${name}: ${(percent * 100).toFixed(0)}%`
//             }
//             outerRadius={100}
//             fill="#8884d8"
//             dataKey="value"
//           >
//             {data.map((entry, index) => (
//               <Cell key={`cell-${index}`} fill={COLORS[index]} />
//             ))}
//           </Pie>
//           <Tooltip content={<CustomTooltip />} />
//           <Legend />
//         </PieChart>
//       </div>
//     </div>
//   );
// };

// export default LiveBusPieChart;
import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import styles from "./piechart.module.css";

const data = [
  { name: "Availability", value: 15 },
  { name: "Required", value: 10 },
  { name: "Loaded", value: 7 },
];

const COLORS = ["#00C49F", "#FFBB28", "#FF4C4C"];

// Random number generator for tooltip (from previous)
const getRandomValue = (name) => {
  switch (name) {
    case "Availability":
      return Math.floor(Math.random() * 10);
    case "Required":
      return Math.floor(Math.random() * 9) + 10;
    case "Loaded":
      return Math.floor(Math.random() * 10) + 19;
    default:
      return 0;
  }
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name } = payload[0];
    const randomValue = getRandomValue(name);

    return (
      <div className={styles.tooltip}>
        <p><strong>{name}: {randomValue}</strong></p>
      </div>
    );
  }
  return null;
};

const LiveBusPieChart = () => {
  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}></h1>
      <div className={styles.chartContainer}>
        <PieChart width={550} height={340}>
          <Pie
            data={data}
            cx={250}
            cy={200}
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          {/* Removed Legend component */}
        </PieChart>

        {/* Custom legend next to pie chart */}
        <div className={styles.legend}>
          {data.map((entry, index) => (
            <div key={entry.name} className={styles.legendItem}>
              <span
                className={styles.legendColor}
                style={{ backgroundColor: COLORS[index] }}
              />
              <span>{entry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveBusPieChart;
