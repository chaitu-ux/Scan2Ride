// import './sidebar2.css';


// function Sidebartwo () {
//     return(
//         <>
//         <div className='sidebar2-background'>
//             <div className='sidebar2-navigation'>
//             <ul>
//                 <p className='sidebar2-title'>SCAN 2 RIDE</p>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//                 <li className='sidebar2-list active'>
//                     <b></b>
//                     <b></b>
//                     <a href='#'>
//                         <span className='sidebar2-icon'>
//                             <i className="fa-solid fa-house"></i>
//                         </span>
//                         <span className='sidebar2-label'>Home</span>
//                     </a>
//                 </li>
//             </ul>
//             </div>
//               <div className='sidebar2-top' >
//                  <i className="fa-solid fa-user"></i>
//                   <i className="fa-solid fa-user"></i>
//               </div>
           
//         </div>

//         <div ></div>
//         </>
//     )
// }
// export default Sidebartwo;


// import './sidebar2.css';
// import { useState } from 'react';

// function Sidebartwo() {
//     const [isOpen, setIsOpen] = useState(false);

//     const toggleSidebar = () => {
//         setIsOpen(!isOpen);
//     };

//     const navItems = [
//         { icon: "fa-house", label: "Home" },
//         { icon: "fa-user", label: "Students" },
//         { icon: "fa-bus", label: "Buses" },
//         { icon: "fa-clipboard-list", label: "Attendance" },
//         { icon: "fa-chart-column", label: "Reports" },
//         { icon: "fa-gear", label: "Settings" }
//     ];

//     return (
//         <div className={`sidebar2-background ${isOpen ? 'open' : ''}`}>
//             <div className="sidebar2-top">
//                 <i
//                     className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} toggle-icon`}
//                     onClick={toggleSidebar}
//                 ></i>
//             </div>
//             <div className="sidebar2-navigation">
//                 {isOpen && <p className="sidebar2-title">SCAN 2 RIDE</p>}
//                 <ul>
//                     {navItems.map((item, index) => (
//                         <li key={index} className={`sidebar2-list ${index === 0 ? 'active' : ''}`}>
//                             <a href="#">
//                                 <i className={`fa-solid ${item.icon}`}></i>
//                                 {isOpen && <span className="sidebar2-label">{item.label}</span>}
//                             </a>
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//     );
// }

// export default Sidebartwo;






import './sidebar.css';
import { useState } from 'react';

function Sidebartwo({ onToggle }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        const newState = !isOpen;
        setIsOpen(newState);
        if (onToggle) onToggle(newState);   
    };

    const navItems = [
        { icon: "fa-house", label: "Home" },
    { icon: "fa-qrcode", label: "Scanner" },
    { icon: "fa-user", label: "Students" },
    { icon: "fa-bus", label: "Buses" },
    { icon: "fa-id-badge", label: "Drivers" },
    { icon: "fa-chart-column", label: "Reports" },
    { icon: "fa-gear", label: "Settings" }
    ];

    return (
        <div className='sidebar-container'>
            <div className={`sidebar2-background ${isOpen ? 'open' : ''}`}>
                <div className="sidebar2-top">
                    <i
                        className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} toggle-icon`}
                        onClick={toggleSidebar}
                    ></i>
                </div>
                <div className="sidebar2-navigation">
                    {isOpen && <p className="sidebar2-title">SCAN 2 RIDE</p>}
                    <ul>
                        {navItems.map((item, index) => (
                            <li key={index} className={`sidebar2-list ${index === 0 ? 'active' : ''}`}>
                                <a href="#">
                                    <i className={`fa-solid ${item.icon}`}></i>
                                    {isOpen && <span className="sidebar2-label">{item.label}</span>}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Sidebartwo;










