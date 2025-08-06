// import './home.css';
// // import Nav from './components/nav';
// // import Left from './components/left';
// import { Outlet } from 'react-router-dom';
// import Header from './components/header';
// import Sidebartwo from './components/sidebar2';



// function Home () {
//   return(
//     <div className='home-background'>
//       {/* <Nav/>
//       <Left/>
//       <Outlet/> */}

//       <Header/>
//       <Sidebartwo/>
//      <Outlet/>

//     </div>
//   )
// }
// export default Home;


// import './home.css';
// import Header from './components/header';
// import Sidebartwo from './components/sidebar2';
// import { Outlet } from 'react-router-dom';

// function Home() {
//   return (
//     <div className="home-background">
//       <Header/>
//       <div className='home-side'>
//         <Sidebartwo/>
//       </div>
//       <div className='home-middle'>
//         <Outlet/>
//       </div> 
       
//     </div>
//   );
// }

// export default Home;


import './home.css';
import Header from './components/header';
import Sidebartwo from './components/sidebar2';
import { Outlet } from 'react-router-dom';

function Home() {
  return (
    <div className="home-background">

    {/* <div className='home-sidebar'> */}
      <Sidebartwo/>
    {/* </div> */}
    <div className='home-rightbox'></div>


      {/* <Header />
      <div className="home-body">
        <Sidebartwo />
        <div className="home-content">
          <Outlet />
        </div>
      </div> */}
    </div>
  );
}

export default Home;

