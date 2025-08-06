import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";
import "./homedata.css";
import BarChart from "../pages/Barchart";

const socket = io("http://localhost:5000");

function Homedata() {
  const [summary, setSummary] = useState({
    presentStudents: 0,
    totalStudents: 0,
    activeBuses: 0,
    totalBuses: 0,
  });
  const [lastScanned, setLastScanned] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const [attendanceRes, studentsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/attendance/summary"),
          axios.get("http://localhost:5000/api/students"),
        ]);

        const summaryData = attendanceRes.data;
        const students = studentsRes.data;

        const presentStudents = summaryData.reduce((sum, b) => sum + b.count, 0);
        const uniqueBuses = [...new Set(students.map(s => s.busNumber))];
        const activeBuses = summaryData.length;

        setSummary({
          presentStudents,
          totalStudents: students.length,
          activeBuses,
          totalBuses: uniqueBuses.length,
        });
      } catch (err) {
        console.error("❌ Failed to fetch summary data:", err);
      }
    };

    fetchSummary();

    socket.on("attendance-updated", (data) => {
      fetchSummary();
      setLastScanned(data);
    });

    return () => socket.disconnect();
  }, []);

  const { presentStudents, totalStudents, activeBuses, totalBuses } = summary;
  const attendancePercent = totalStudents > 0 ? Math.round((presentStudents / totalStudents) * 100) : 0;
  const busPercent = totalBuses > 0 ? Math.round((activeBuses / totalBuses) * 100) : 0;

  // Generate segments dynamically based on progress
  const generateSegments = (progress) => {
    const totalSegments = 36; // Number of segments
    const angleStep = 360 / totalSegments;
    const segments = [];

    for (let i = 0; i < totalSegments; i++) {
      const isActive = (i / totalSegments) * 100 <= progress;
      const angle = (i * angleStep) * (Math.PI / 180);
      const x = 50 + 50 * Math.cos(angle);
      const y = 50 + 50 * Math.sin(angle);

      segments.push(
        <div
          key={i}
          className={`segment ${isActive ? "active" : ""}`}
          style={{
            transform: `rotate(${i * angleStep}deg) translateY(-50px)`
          }}
        />
      );
    }
    return segments;
  };

  return (
    <div className="homedata-background">
      <div className="homedata-top-box">
        {/* Live Attendance Box */}
        <div className="homedata-box1">
          <div className="homdata-box1-matter">
            <div className="dot"></div>
            <Link to='/home/LiveAttendance'><h2>Live Attendance</h2></Link>
           
            <p>{presentStudents} of {totalStudents} Students</p>
          </div>
          <div className="homdata-box1-circle">
            <div className="homedata-circle-icon1">
              <div className="circleContainer">
                {generateSegments(attendancePercent)}
                <div className="circleCenter">{attendancePercent}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Buses Box */}
        <div className="homedata-box1">
          <div className="homdata-box2-matter">
            <div className="dot"></div>
            <Link to='/home/buslist'><h2>Live Buses</h2></Link>
            
            <p>{activeBuses} of {totalBuses} Buses Active</p>
          </div>
          <div className="homdata-box2-circle">
            <div className="homedata-circle-icon2">
              <div className="circleContainer">
                {generateSegments(busPercent)}
                <div className="circleCenter">{busPercent}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scanner Status */}
        <div className="homedata-box1">
          <div className="homdata-box3-matter">
            <div className="dot"></div>
            <Link to='/scanpage'><h2>Live Scanner</h2></Link>
            <h1>{lastScanned ? lastScanned.status : "Awaiting"}</h1>
            <p>Last scanned: {lastScanned ? lastScanned.time : "--"}</p>
          </div>
          <div className="homdata-box3-circle">
            <div className="homedata-circle-icon3">
              <i className="fa-solid fa-qrcode"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart Section */}
      <div className="homedata-last-box">
        <div className="homedata-lastbox-middle">
          <BarChart />
        </div>
      </div>
    </div>
  );
}

export default Homedata;