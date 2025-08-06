// import './Businfo.css';

// const Businfo=()=>{
//     return(
//             <>
//             <div className="businfo-main">
//                 <div className='buspage-mainbox'>
//         <div className='buspage-topbox'>
//           <div className='buspage-topbox-one'>
//             <div className='buspage-one-top'>229</div>
//             <div className='buspage-one-down'>
//               <i class="fa-solid fa-bus" ></i>
//             </div>
//           </div>
//           <div className='buspage-topbox-third'>
//             <div className='buspage-third-photo'>
//               <div className='buspage-photo-box'></div>
//             </div>
//             <div className='buspage-third-right'>
//               <div className='buspage-right-box1'>Durga Prasad</div>
//               <div className='buspage-right-box1'>‪+91 9678534421‬</div>
//               <div className='buspage-right-box1'>229</div>
//             </div>
//           </div>
//           <div className='buspage-topbox-two'>
//             <div className='buspage-two-right'>
//               <div className='buspage-tworight-status'>Today :</div>
//               <div className='buspage-tworight-day'>Monday</div>
//               <div className='buspage-tworight-date'>22/06/2025</div>
//             </div>
//             <div className='buspage-two-left'>
//               <div className='buspage-left-circle'><i class="fa-solid fa-calendar-days"></i></div>
//             </div>
//           </div>
//         </div>
//         <div className='buspage-lastbox'>
//           <div className='buspage-last-title'>STUDENT DETAILS :</div>
//           <div className='buspage-last-table'>
//         <table>
//         <thead>
//           <tr>
//             <th>S.No</th>
//             <th>Student ID</th>
//             <th>Name</th>
//             <th>Branch</th>
//             <th>Section</th>
//             <th>Time</th>
//             <th>Check-in</th>
//             <th>Checkout</th>
//             <th>View</th>
//           </tr>
//         </thead>
//         {/* <tbody>
//           {filteredStudents.map((s, index) => (
//             <tr key={s._id || index}>
//               <td>{index + 1}</td>
//               <td>{s.studentId}</td>
//               <td>{s.name}</td>
//               <td>{s.branch}</td>
//               <td>{s.section}</td>
//               <td>{s.time}</td>
//               <td>{s.checkin ? '✔' : '-'}</td>
//               <td>{s.checkout ? '✔' : '-'}</td>
//               <td>
//                 <button className="view-btn">View</button>
//               </td>
//             </tr>
//           ))}
//         </tbody> */}
//       </table>
//           </div>
//         </div>
//       </div>
//             </div>
//             </>
//     )
// }
// export default Businfo;




// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import './Businfo.css';
// import axios from 'axios';

// const Businfo = () => {
//   const { busNumber } = useParams(); // dynamic bus number from URL
//   const [busData, setBusData] = useState(null);

// useEffect(() => {
//   axios.get(`http://localhost:5000/api/bus-students/${busNumber}`)
//     .then(response => {
//       console.log("Fetched data:", response.data);
//       setBusData(response.data);
//     })
//     .catch(error => {
//       console.error("Error fetching bus data:", error);
//     });
// }, [busNumber]);


//   return (
//     <>
//       <div className="businfo-main">
//         <div className='buspage-mainbox'>
//           <div className='buspage-topbox'>
//             <div className='buspage-topbox-one'>
//               <div className='buspage-one-top'>{busData?.busNumber || '---'}</div>
//               <div className='buspage-one-down'>
//                 <i className="fa-solid fa-bus"></i>
//               </div>
//             </div>
//             <div className='buspage-topbox-third'>
//               <div className='buspage-third-photo'>
//                 <div className='buspage-photo-box'></div>
//               </div>
//               <div className='buspage-third-right'>
//                 <div className='buspage-right-box1'>{busData?.driver || 'Loading...'}</div>
//                 <div className='buspage-right-box1'>{busData?.driverPhone || '---'}</div>
//                 <div className='buspage-right-box1'>{busData?.busNumber || '---'}</div>
//               </div>
//             </div>
//             <div className='buspage-topbox-two'>
//               <div className='buspage-two-right'>
//                 <div className='buspage-tworight-status'>Today :</div>
//                 <div className='buspage-tworight-day'>{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</div>
//                 <div className='buspage-tworight-date'>{new Date().toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '/')}</div>
//               </div>
//               <div className='buspage-two-left'>
//                 <div className='buspage-left-circle'>
//                   <i className="fa-solid fa-calendar-days"></i>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className='buspage-lastbox'>
//             <div className='buspage-last-title'>STUDENT DETAILS :</div>
//             <div className='buspage-last-table'>
//               <table>
//                 <thead>
//                   <tr>
//                     <th>S.No</th>
//                     <th>Student ID</th>
//                     <th>Name</th>
//                     <th>Branch</th>
//                     <th>Section</th>
//                     <th>Time</th>
//                     <th>Check-in</th>
//                     <th>Checkout</th>
//                     <th>View</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {busData?.students?.length > 0 ? (
//                     busData.students.map((student, index) => (
//                       <tr key={index}>
//                         <td>{index + 1}</td>
//                         <td>{student.studentid}</td>
//                         <td>{student.name}</td>
//                         <td>{student.branch}</td>
//                         <td>{student.section || 'A'}</td>
//                         <td>08:00 AM</td>
//                         <td>✔</td>
//                         <td>❌</td>
//                         <td><i className="fa-solid fa-eye"></i></td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="9">No students found for this bus ra!</td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Businfo;


// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import "./Businfo.css";
// import axios from "axios";

// const Businfo = () => {
//   const { busNumber } = useParams();
//   const [busData, setBusData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     setError(null);
//     axios
//       .get(`http://localhost:5000/api/bus-students/${busNumber}`)
//       .then((response) => {
//         setBusData(response.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError("Error fetching bus data");
//         setLoading(false);
//         console.error(err);
//       });
//   }, [busNumber]);

//   if (loading) {
//     return <div className="businfo-main">Loading bus information...</div>;
//   }

//   if (error) {
//     return <div className="businfo-main">{error}</div>;
//   }

//   return (
//     <div className="businfo-main">
//       <div className="buspage-mainbox">
//         <div className="buspage-topbox">
//           <div className="buspage-topbox-one">
//             <div className="buspage-one-top">{busData?.busNumber || "---"}</div>
//             <div className="buspage-one-down">
//               <i className="fa-solid fa-bus"></i>
//             </div>
//           </div>
//           <div className="buspage-topbox-third">
//             <div className="buspage-third-photo">
//               <div className="buspage-photo-box"></div>
//             </div>
//             <div className="buspage-third-right">
//               <div className="buspage-right-box1">
//                 {busData?.driver || "Driver not available"}
//               </div>
//               <div className="buspage-right-box1">
//                 {busData?.driverPhone || "---"}
//               </div>
//               <div className="buspage-right-box1">
//                 {busData?.busNumber || "---"}
//               </div>
//             </div>
//           </div>
//           <div className="buspage-topbox-two">
//             <div className="buspage-two-right">
//               <div className="buspage-tworight-status">Today :</div>
//               <div className="buspage-tworight-day">
//                 {new Date().toLocaleDateString("en-US", { weekday: "long" })}
//               </div>
//               <div className="buspage-tworight-date">
//                 {new Date()
//                   .toLocaleDateString("en-US", {
//                     day: "2-digit",
//                     month: "2-digit",
//                     year: "numeric",
//                   })
//                   .replace(/\//g, "/")}
//               </div>
//             </div>
//             <div className="buspage-two-left">
//               <div className="buspage-left-circle">
//                 <i className="fa-solid fa-calendar-days"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="buspage-lastbox">
//           <div className="buspage-last-title">STUDENT DETAILS :</div>
//           <div className="buspage-last-table">
//             <table>
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th>Student ID</th>
//                   <th>Name</th>
//                   <th>Branch</th>
//                   <th>Section</th>
//                   <th>Time</th>
//                   <th>Check-in</th>
//                   <th>Checkout</th>
//                   <th>View</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {busData?.students?.length > 0 ? (
//                   busData.students.map((student, index) => (
//                     <tr key={student._id}>
//                       <td>{index + 1}</td>
//                       <td>{student.studentid}</td>
//                       <td>{student.name}</td>
//                       <td>{student.branch}</td>
//                       <td>{student.section || "-"}</td>
//                       <td>{student.time || "-"}</td>
//                       <td>{student.checkIn ? "✔" : "❌"}</td>
//                       <td>{student.checkOut ? "✔" : "❌"}</td>
//                       <td>
//                         <i className="fa-solid fa-eye"></i>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="9">No students found for this bus ra!</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Businfo;






// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import styles from "./styles/Businfo.module.css"; // updated import

// const Businfo = () => {
//   const { busNumber } = useParams();
//   const [busData, setBusData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     setError(null);
//     axios
//       .get(`http://localhost:5000/api/bus-students/${busNumber}`)
//       .then((response) => {
//         setBusData(response.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError("Error fetching bus data");
//         setLoading(false);
//         console.error(err);
//       });
//   }, [busNumber]);

//   if (loading) {
//     return <div className={styles.businfoMain}>Loading bus information...</div>;
//   }

//   if (error) {
//     return <div className={styles.businfoMain}>{error}</div>;
//   }

//   return (
//     <div className={styles.businfoMain}>
//       <div className={styles.buspageMainbox}>
//         <div className={styles.buspageTopbox}>
//           <div className={styles.buspageTopboxOne}>
//             <div className={styles.buspageOneTop}>{busData?.busNumber || "---"}</div>
//             <div className={styles.buspageOneDown}>
//               <i className="fa-solid fa-bus"></i>
//             </div>
//           </div>

//           <div className={styles.buspageTopboxThird}>
//             <div className={styles.buspageThirdPhoto}>
//               <div className={styles.buspagePhotoBox}></div>
//             </div>
//             <div className={styles.buspageThirdRight}>
//               <div className={styles.buspageRightBox}>{busData?.driver || "Driver not available"}</div>
//               <div className={styles.buspageRightBox}>{busData?.driverPhone || "---"}</div>
//               <div className={styles.buspageRightBox}>{busData?.busNumber || "---"}</div>
//             </div>
//           </div>

//           <div className={styles.buspageTopboxTwo}>
//             <div className={styles.buspageTwoRight}>
//               <div className={styles.buspageStatus}>Today :</div>
//               <div className={styles.buspageDay}>
//                 {new Date().toLocaleDateString("en-US", { weekday: "long" })}
//               </div>
//               <div className={styles.buspageDate}>
//                 {new Date()
//                   .toLocaleDateString("en-US", {
//                     day: "2-digit",
//                     month: "2-digit",
//                     year: "numeric",
//                   })
//                   .replace(/\//g, "/")}
//               </div>
//             </div>
//             <div className={styles.buspageTwoLeft}>
//               <div className={styles.buspageLeftCircle}>
//                 <i className="fa-solid fa-calendar-days"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className={styles.buspageLastbox}>
//           <div className={styles.buspageLastTitle}>STUDENT DETAILS :</div>
//           <div className={styles.buspageLastTable}>
//             <table>
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th>Student ID</th>
//                   <th>Name</th>
//                   <th>Branch</th>
//                   <th>Section</th>
//                   <th>Time</th>
//                   <th>Check-in</th>
//                   <th>Checkout</th>
//                   <th>View</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {busData?.students?.length > 0 ? (
//                   busData.students.map((student, index) => (
//                     <tr key={student._id}>
//                       <td>{index + 1}</td>
//                       <td>{student.studentid}</td>
//                       <td>{student.name}</td>
//                       <td>{student.branch}</td>
//                       <td>{student.section || "-"}</td>
//                       <td>{student.time || "-"}</td>
//                       <td>{student.checkIn ? "✔" : "❌"}</td>
//                       <td>{student.checkOut ? "✔" : "❌"}</td>
//                       <td>
//                         <i className="fa-solid fa-eye"></i>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="9">No students found for this bus ra!</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Businfo;







// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import styles from "./styles/Businfo.module.css";

// const Businfo = () => {
//   const { busNumber } = useParams();
//   const [busData, setBusData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     setError(null);
//     axios
//       .get(`http://localhost:5000/api/bus-students/${busNumber}`)
//       .then((response) => {
//         setBusData(response.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError("Error fetching bus data");
//         setLoading(false);
//         console.error(err);
//       });
//   }, [busNumber]);

//   if (loading) {
//     return <div className={styles.businfoMain}>Loading bus information...</div>;
//   }

//   if (error) {
//     return <div className={styles.businfoMain}>{error}</div>;
//   }

//   return (
//     <div className={styles.businfoMain}>
//       <div className={styles.buspageMainbox}>
//         <div className={styles.buspageTopbox}>
//           {/* Bus number box */}
//           <div className={styles.buspageTopboxOne}>
//             <div className={styles.buspageOneTop}>{busData?.busNumber || "---"}</div>
//             <div className={styles.buspageOneDown}>
//               <i className="fa-solid fa-bus"></i>
//             </div>
//           </div>

//           {/* Driver Details Box */}
//           <div className={styles.buspageTopboxThird}>
//             <div className={styles.buspageThirdPhoto}>
//               <div className={styles.buspagePhotoBox}>
//                 {busData?.driverImage ? (
//                   <img src={`http://localhost:5000${busData.driverImage}`} alt="Driver" className={styles.driverImg} />
//                 ) : (
//                   <div className={styles.noImg}>No Image</div>
//                 )}
//               </div>
//             </div>
//             <div className={styles.buspageThirdRight}>
//               <div className={styles.buspageRightBox}>{busData?.driver || "Driver not available"}</div>
//               <div className={styles.buspageRightBox}>{busData?.driverPhone || "---"}</div>
//               <div className={styles.buspageRightBox}>{busData?.busNumber || "---"}</div>
//             </div>
//           </div>

//           {/* Date Display Box */}
//           <div className={styles.buspageTopboxTwo}>
//             <div className={styles.buspageTwoRight}>
//               <div className={styles.buspageStatus}>Today :</div>
//               <div className={styles.buspageDay}>
//                 {new Date().toLocaleDateString("en-US", { weekday: "long" })}
//               </div>
//               <div className={styles.buspageDate}>
//                 {new Date()
//                   .toLocaleDateString("en-US", {
//                     day: "2-digit",
//                     month: "2-digit",
//                     year: "numeric",
//                   })
//                   .replace(/\//g, "/")}
//               </div>
//             </div>
//             <div className={styles.buspageTwoLeft}>
//               <div className={styles.buspageLeftCircle}>
//                 <i className="fa-solid fa-calendar-days"></i>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Student Table */}
//         <div className={styles.buspageLastbox}>
//           <div className={styles.buspageLastTitle}>STUDENT DETAILS :</div>
//           <div className={styles.buspageLastTable}>
//             <table>
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th>Student ID</th>
//                   <th>Name</th>
//                   <th>Branch</th>
//                   {/* <th>Section</th>
//                   <th>Time</th> */}
//                   <th>Check-in</th>
//                   <th>Checkout</th>
//                   <th>View</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {busData?.students?.length > 0 ? (
//                   busData.students.map((student, index) => (
//                     <tr key={student._id}>
//                       <td>{index + 1}</td>
//                       <td>{student.studentid}</td>
//                       <td>{student.name}</td>
//                       <td>{student.branch}</td>
//                       {/* <td>{student.section || "-"}</td>
//                       <td>{student.time || "-"}</td> */}
//                       <td>{student.checkIn ? "✔" : "❌"}</td>
//                       <td>{student.checkOut ? "✔" : "❌"}</td>
//                       <td>
//                         <i className="fa-solid fa-eye"></i>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="9">No students found for this bus ra!</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Businfo;




import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./styles/Businfo.module.css";

const Businfo = () => {
  const { busNumber } = useParams();
  const [busData, setBusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const closeModal = () => setSelected(null);

  const formatTime = (timeString) => {
    if (!timeString) return "-";
    const date = new Date(timeString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get(`http://localhost:5000/api/bus-students/${busNumber}`)
      .then((response) => {
        setBusData(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Error fetching bus data");
        setLoading(false);
        console.error(err);
      });
  }, [busNumber]);

  if (loading) {
    return <div className={styles.businfoMain}>Loading bus information...</div>;
  }

  if (error) {
    return <div className={styles.businfoMain}>{error}</div>;
  }

  return (
    <div className={styles.businfoMain}>
      <div className={styles.buspageMainbox}>
        <div className={styles.buspageTopbox}>
          {/* Bus number box */}
          <div className={styles.buspageTopboxOne}>
            <div className={styles.buspageOneTop}>{busData?.busNumber || "---"}</div>
            <div className={styles.buspageOneDown}>
              <i className="fa-solid fa-bus"></i>
            </div>
          </div>

          {/* Driver Details Box */}
          <div className={styles.buspageTopboxThird}>
            <div className={styles.buspageThirdPhoto}>
              <div className={styles.buspagePhotoBox}>
                {busData?.driverImage ? (
                  <img src={`http://localhost:5000${busData.driverImage}`} alt="Driver" className={styles.driverImg} />
                ) : (
                  <div className={styles.noImg}>No Image</div>
                )}
              </div>
            </div>
            <div className={styles.buspageThirdRight}>
              <div className={styles.buspageRightBox}>{busData?.driver || "Driver not available"}</div>
              <div className={styles.buspageRightBox}>{busData?.driverPhone || "---"}</div>
              <div className={styles.buspageRightBox}>{busData?.busNumber || "---"}</div>
            </div>
          </div>

          {/* Date Display Box */}
          <div className={styles.buspageTopboxTwo}>
            <div className={styles.buspageTwoRight}>
              <div className={styles.buspageStatus}>Today :</div>
              <div className={styles.buspageDay}>
                {new Date().toLocaleDateString("en-US", { weekday: "long" })}
              </div>
              <div className={styles.buspageDate}>
                {new Date()
                  .toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })
                  .replace(/\//g, "/")}
              </div>
            </div>
            <div className={styles.buspageTwoLeft}>
              <div className={styles.buspageLeftCircle}>
                <i className="fa-solid fa-calendar-days"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Student Table */}
        <div className={styles.buspageLastbox}>
          <div className={styles.buspageLastTitle1}>STUDENT DETAILS :</div>
          <div className={styles.buspageLastTable}>
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Branch</th>
                  <th>Check-in</th>
                  <th>Checkout</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {busData?.students?.length > 0 ? (
                  busData.students.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.studentid}</td>
                      <td>{student.name}</td>
                      <td>{student.branch}</td>
                      <td>{student.checkIn ? "✔" : "❌"}</td>
                      <td>{student.checkOut ? "✔" : "❌"}</td>
                      <td>
                        <button
                          className={styles.viewBtn}
                          onClick={() => setSelected(student)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No students found for this bus ra!</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Section */}
      {selected && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>{selected.name}</h3>
            <p><strong>ID:</strong> {selected.studentid}</p>
            <p><strong>Branch:</strong> {selected.branch}</p>
            <p><strong>Bus No:</strong> {selected.busNumber}</p>
            <p><strong>Check-in:</strong> {formatTime(selected.checkInTime)}</p>
            <p><strong>Check-out:</strong> {formatTime(selected.checkOutTime)}</p>
            <button className={styles.closeBtn} onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Businfo;
