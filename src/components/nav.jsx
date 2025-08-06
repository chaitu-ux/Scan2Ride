// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Nav.css";

// const Nav = () => {
//   const [search, setSearch] = useState("");

//   return (
//     <>
//       <div className="nav">
//         <div className="nav1">
//           <div className="nav1-sub1">
//           </div>
//           <input
//             type="text"
//             placeholder="Search bar..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           className="  search-bar"
//           />
//           {/* <div className="nav1-sub2"></div> */}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Nav;
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./Nav.css";
// import profileImg from "./public/user-profile-icon-vector-avatar-600nw-2220431045.webp"; // Ensure you have this image

// const Nav = () => {
//   const navigate = useNavigate();

//   const handleProfileClick = () => {
//     navigate("/");
//   };

//   return (
//     <div className="nav">
//       <div className="nav1">
//         <div className="nav1-sub1">
//           {/* You can add a logo or title here if needed */}
//         </div>

//         {/* Profile Picture */}
//         <div className="profile-icon-container" onClick={handleProfileClick}>
//           <img
//             src={profileImg}
//             alt="Profile"
//             className="profile-icon"
//             title="Go to Profile"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Nav;
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./Nav.css";

// const Nav = () => {
//   const navigate = useNavigate();

//   const handleProfileClick = () => {
//     navigate("/profile");
//   };

//   return (
//     <div className="nav">
//       <div className="nav1">
//         <div className="nav1-sub1">
//           {/* You can add a logo or title here if needed */}
//         </div>

//         {/* Profile Picture */}
//         <div className="profile-icon-container">profile
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Nav;


import React from "react";
import { useNavigate } from "react-router-dom";
import "./Nav.css";

const Nav = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/profile"); 
  };

  return (
    <div className="nav">
      <div className="nav1">
        <div className="nav1-sub1"></div>
        <div className="profile-icon-container">profile
        </div>
      </div>
    </div>
  );
};

export default Nav;
