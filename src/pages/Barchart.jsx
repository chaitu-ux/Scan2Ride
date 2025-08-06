// // src/components/BarChart.jsx
// import React, { useEffect, useState } from "react";
// import { Bar } from "react-chartjs-2";
// import axios from "axios";
// import { io } from "socket.io-client";
// import {
//   Chart as ChartJS,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const socket = io("http://localhost:5000"); // 👈 Backend URL

// function BarChart() {
//   const [busData, setBusData] = useState([]);
//   const [selectedBus, setSelectedBus] = useState(null);

//   useEffect(() => {
//     fetchBusWiseData();

//     // 🟢 Listen for socket events
//     socket.on("attendanceUpdated", () => {
//       console.log("📡 Attendance updated, refetching chart data...");
//       fetchBusWiseData(); // Re-fetch on update
//     });

//     return () => {
//       socket.off("attendanceUpdated");
//     };
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   const chartData = {
//     labels: busData.map((item) => item._id),
//     // datasets: [
//     //   {
//     //     label: "Students per Bus",
//     //     data: busData.map((item) => item.studentCount),
//     //     backgroundColor: "#ff8100",
//     //   },
//     // ],

//     datasets: [
//   {
//     label: "Students per Bus",
//     data: busData.map((item) => item.studentCount),
//     backgroundColor: busData.map(() => "#ff8100"), // 🔸 Apply color to each bar
//     borderRadius: 8,
//     barPercentage: 0.6,
//     categoryPercentage: 0.5,
//     color: "white"
//   },
// ],

//   };

//   const options = {
//     onClick: (event, elements) => {
//       if (elements.length > 0) {
//         const index = elements[0].index;
//         setSelectedBus({
//           busNumber: chartData.labels[index],
//           count: chartData.datasets[0].data[index],
//         });
//       }
//     },
//     plugins: {
//       legend: { display: false },
//     },
//     scales: {
//       y: { beginAtZero: true },
//     },
//   };

//   return (
//     <div className="chart-container"       style={{
//     height: "280px",
//     maxWidth: "1000px",
//     margin: "auto",
//     background: "#0D0D0D",
//     color:'#ffffff',
//     borderRadius: "12px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     padding: "10px",
//     overflow: "hidden",
//   }}>
//       <Bar data={chartData} options={options} />
//       {selectedBus && (
//         <div className="bus-info">
//           🚌 Bus {selectedBus.busNumber}: {selectedBus.count} Students
//         </div>
//       )}
//     </div>
//   );
// }

// export default BarChart;





// // src/components/BarChart.jsx
// import React, { useEffect, useState } from "react";
// import { Bar } from "react-chartjs-2";
// import axios from "axios";
// import { io } from "socket.io-client";
// import {
//   Chart as ChartJS,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// const socket = io("http://localhost:5000"); // Adjust if your backend is hosted elsewhere

// function BarChart() {
//   const [busData, setBusData] = useState([]);
//   const [selectedBus, setSelectedBus] = useState(null);

//   useEffect(() => {
//     fetchBusWiseData();

//     // Realtime updates from socket
//     socket.on("attendanceUpdated", () => {
//       console.log("📡 Attendance updated, refetching chart data...");
//       fetchBusWiseData();
//     });

//     return () => {
//       socket.off("attendanceUpdated");
//     };
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   const chartData = {
//     labels: busData.map((item) => item._id),
//     datasets: [
//       {
//         label: "Students per Bus",
//         data: busData.map((item) => item.studentCount),
//         backgroundColor: "#FF8100", // Glowing Orange
//         borderRadius: 10,
//         barPercentage: 0.6,
//         categoryPercentage: 0.5,
//       },
//     ],
//   };

//   const options = {
//     onClick: (event, elements) => {
//       if (elements.length > 0) {
//         const index = elements[0].index;
//         setSelectedBus({
//           busNumber: chartData.labels[index],
//           count: chartData.datasets[0].data[index],
//         });
//       }
//     },
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: { display: false },
//       tooltip: {
//         backgroundColor: "#1a1a1a",
//         titleColor: "#ffffff",
//         bodyColor: "#FF8100",
//         borderColor: "#FF8100",
//         borderWidth: 1,
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           color: "#FFFFFF", // Y-axis text color
//         },
//         grid: {
//           color: "#333333",
//         },
//       },
//       x: {
//         ticks: {
//           color: "#FFFFFF", // X-axis text color
//         },
//         grid: {
//           color: "#333333",
//         },
//       },
//     },
//   };

//    return (
//     <div className="chart-container"       style={{
//     height: "300px",
//     maxWidth: "2000px",
//     margin: "auto",
//     background: "#0D0D0D",
//     color:'#ffffff',
//     borderRadius: "12px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     padding: "10px",
//     overflow: "hidden",
//   }}>
//       <Bar data={chartData} options={options} />
//       {selectedBus && (
//         <div className="bus-info">
//           🚌 Bus {selectedBus.busNumber}: {selectedBus.count} Students
//         </div>
//       )}
//     </div>
//   );
// }

// export default BarChart;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import "./Barchart.css"; // For custom glowing effects

// const socket = io("http://localhost:5000");

// function CircularChart() {
//   const [busData, setBusData] = useState([]);

//   useEffect(() => {
//     fetchBusWiseData();

//     socket.on("attendanceUpdated", () => {
//       console.log("📡 Attendance updated, refetching chart data...");
//       fetchBusWiseData();
//     });

//     return () => {
//       socket.off("attendanceUpdated");
//     };
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   return (
//     <div className="circular-chart-container">
//       {busData.map((bus, index) => (
//         <div key={index} className="circular-item">
//           <div className="circular-glow">
//             <CircularProgressbar
//               value={bus.studentCount}
//               text={`${bus.studentCount}`}
//               maxValue={30}
//               styles={buildStyles({
//                 pathColor: "#FF8100",
//                 textColor: "#fff",
//                 trailColor: "#222",
//                 textSize: "16px",
//               })}
//             />
//           </div>
//           <div className="bus-label">🚌 {bus._id}</div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default CircularChart;




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import "./Barchart.css";

// const socket = io("http://localhost:5000");

// function CircularChart() {
//   const [busData, setBusData] = useState([]);
//   const gradientColors = [
//   "#FF7F50", // Coral
//   "#7FFF00", // Chartreuse
//   "#00FFFF", // Aqua
//   "#FF00FF", // Magenta
//   "#FFD700", // Gold
//   "#1E90FF", // DodgerBlue
//   "#DA70D6", // Orchid
// ];


//   useEffect(() => {
//     fetchBusWiseData();
//     socket.on("attendanceUpdated", fetchBusWiseData);
//     return () => socket.off("attendanceUpdated");
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   return (
//     <div className="timeline-chart-container">
//       <div className="horizontal-line"></div>
    
//       <div className="timeline-items">
//         {busData.map((bus, index) => (
//           <div key={index} className="timeline-item">
//             <div className="progress-wrapper">
//               <CircularProgressbar
//   value={bus.studentCount}
//   text={`${bus.studentCount}`}
//   maxValue={30}
//   styles={buildStyles({
//     pathColor: gradientColors[index % gradientColors.length],
//     textColor: "#fff",
//     trailColor: "#222",
//     textSize: "29px",
//   })}
// />

//             </div>
//             <div className="vertical-line" />
//             <div className="dotinbarchart" />
//             <div className="bus-label"> {bus._id}</div>
//           </div>
          
//         ))}
//       </div>
//     </div>
//   );
// }

// export default CircularChart;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import "./Barchart.css";

// const socket = io("http://localhost:5000");

// function CircularChart() {
//   const [busData, setBusData] = useState([]);

//   useEffect(() => {
//     fetchBusWiseData();
//     socket.on("attendanceUpdated", fetchBusWiseData);
//     return () => socket.off("attendanceUpdated");
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   return (
//     <div className="timeline-chart-container">
//       <svg width="0" height="0">
//         <defs>
//           {/* <linearGradient id="multiColorGradient" x1="1" y1="0" x2="0" y2="1">
//             <stop offset="0%" stopColor="#ff6a00" />
//             <stop offset="25%" stopColor="#ffcc00" />
//             <stop offset="50%" stopColor="#33cc33" />
//             <stop offset="75%" stopColor="#00ccff" />
//             <stop offset="100%" stopColor="#cc00ff" />
//           </linearGradient> */}
//           <linearGradient id="multiColorGradient" x1="1" y1="0" x2="0" y2="1">
//   <stop offset="0%" stopColor="#00FFC3" />     {/* Aqua Mint */}
//   <stop offset="20%" stopColor="#00D1FF" />    {/* Sky Blue */}
//   <stop offset="45%" stopColor="#7A5FFF" />    {/* Indigo Violet */}
//   <stop offset="70%" stopColor="#FF00E0" />    {/* Neon Pink */}
//   <stop offset="100%" stopColor="#FF6FD8" />   {/* Soft Magenta */}
// </linearGradient>

           
//         </defs>
//       </svg>

//       <div className="horizontal-line"></div>
//       <div className="timeline-items">
//         {busData.map((bus, index) => (
//           <div key={index} className="timeline-item">
//             <div className="progress-wrapper">
//               <CircularProgressbar
//                 value={bus.studentCount}
//                 text={`${bus.studentCount}`}
//                 maxValue={30}
//                 styles={buildStyles({
//                   pathColor: "url(#multiColorGradient)",
//                   textColor: "#fff",
//                   trailColor: "#222",
//                   textSize: "29px",
//                 })}
//               />
//             </div>
//             <div className="vertical-line" />
//             <div className="dotinbarchart" />
//             <div className="bus-label">{bus._id}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default CircularChart;






import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
// import "./Barchart.css";
import styles from "../styles/Barchart.module.css"

const socket = io("http://localhost:5000");


const gradientList = [
  // 🔥 Starts with VIBRANT RED
  ["#FF4040", "#D81B60", "#FFCA28", "#42A5F5", "#1E88E5"],

  // 💎 Starts with ELECTRIC PURPLE
  ["#AB47BC", "#7E57C2", "#FFCA28", "#26A69A", "#00695C"],

  // 💚 Starts with EMERALD GREEN
  ["#00E676", "#2E7D32", "#FFCA28", "#2196F3", "#3F51B5"],

  // 🌌 Starts with DEEP BLUE
  ["#1E88E5", "#1976D2", "#FFCA28", "#9C27B0", "#6A1B9A"],

  // 🌊 Starts with TEAL
  ["#26A69A", "#00695C", "#FFEB3B", "#00ACC1", "#7B1FA2"],

  // 💜 Starts with RICH PURPLE
  ["#9C27B0", "#6A1B9A", "#FFEB3B", "#42A5F5", "#00E5FF"],
];

function CircularChart() {
  const [busData, setBusData] = useState([]);

  useEffect(() => {
    fetchBusWiseData();
    socket.on("attendanceUpdated", fetchBusWiseData);
    return () => socket.off("attendanceUpdated");
  }, []);

  const fetchBusWiseData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
      setBusData(res.data);
    } catch (err) {
      console.error("Error fetching bus-wise data", err);
    }
  };

  return (
    <div className={styles.timelinechartcontainer}>
      <svg width="0" height="0">
        <defs>
          {busData.map((_, index) => {
            const colors = gradientList[index % gradientList.length];
            return (
              <linearGradient key={index} id={`grad${index}`} x1="1" y1="0" x2="0" y2="1">
                {colors.map((color, i) => (
                  <stop
                    key={i}
                    offset={`${(i / (colors.length - 1)) * 100}%`}
                    stopColor={color}
                  />
                ))}
              </linearGradient>
            );
          })}
        </defs>
      </svg>

      <div className={styles.horizontalline}></div>
      <div className={styles.timelineitems}>
        {busData.map((bus, index) => (
          <div key={index} className={styles.timelineitem}>
            <div className={styles.progresswrapper}>
             <CircularProgressbar 
  value={bus.studentCount}
  text={`${bus.studentCount}`}
  maxValue={30}
  styles={buildStyles({
    pathColor: `url(#grad${index})`,
    textColor: "#fff",
    trailColor: "#222",
    textSize: "29px",
    textFontFamily: '"Ancizar Serif", serif',
  })}
/>

            </div> 
            <div className={styles.verticalline} />
            <div className={styles.dotinbarchart} />
            <div className={styles.buslabel}>{bus._id}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CircularChart;




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { io } from "socket.io-client";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// // import styles from "../styles/Barchart.module.css";


// const socket = io("http://localhost:5000");

// const gradientList = [
//   ["#FF4040", "#D81B60", "#FFCA28", "#42A5F5", "#1E88E5"],
//   ["#AB47BC", "#7E57C2", "#FFCA28", "#26A69A", "#00695C"],
//   ["#00E676", "#2E7D32", "#FFCA28", "#2196F3", "#3F51B5"],
//   ["#1E88E5", "#1976D2", "#FFCA28", "#9C27B0", "#6A1B9A"],
//   ["#26A69A", "#00695C", "#FFEB3B", "#00ACC1", "#7B1FA2"],
//   ["#9C27B0", "#6A1B9A", "#FFEB3B", "#42A5F5", "#00E5FF"],
// ];

// function CircularChart() {
//   const [busData, setBusData] = useState([]);

//   useEffect(() => {
//     fetchBusWiseData();
//     socket.on("attendanceUpdated", fetchBusWiseData);
//     return () => socket.off("attendanceUpdated");
//   }, []);

//   const fetchBusWiseData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/attendance/bus-wise");
//       setBusData(res.data);
//     } catch (err) {
//       console.error("Error fetching bus-wise data", err);
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <svg width="0" height="0">
//         <defs>
//           {busData.map((_, index) => {
//             const colors = gradientList[index % gradientList.length];
//             return (
//               <linearGradient key={index} id={`grad${index}`} x1="1" y1="0" x2="0" y2="1">
//                 {colors.map((color, i) => (
//                   <stop
//                     key={i}
//                     offset={`${(i / (colors.length - 1)) * 100}%`}
//                     stopColor={color}
//                   />
//                 ))}
//               </linearGradient>
//             );
//           })}
//         </defs>
//       </svg>

//       <div className={styles.horizontalLine}></div>
//       <div className={styles.timelineItems}>
//         {busData.map((bus, index) => (
//           <div key={index} className={styles.timelineItem}>
//             <div className={styles.progressWrapper}>
//               <CircularProgressbar
//                 value={bus.studentCount}
//                 text={`${bus.studentCount}`}
//                 maxValue={30}
//                 styles={buildStyles({
//                   pathColor: `url(#grad${index})`,
//                   textColor: "#fff",
//                   trailColor: "#222",
//                   textSize: "29px",
//                   textFontFamily: '"Ancizar Serif", serif',
//                 })}
//               />
//             </div>
//             <div className={styles.verticalLine} />
//             <div className={styles.dot} />
//             <div className={styles.label}>{bus._id}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default CircularChart;
