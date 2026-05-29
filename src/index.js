// import React from 'react';
// import ReactDOM from 'react-dom/client';
// // import './index.css';
// import { BrowserRouter } from 'react-router-dom';

// // import BookingSample from './Components/BookingSample';
// // import HotelDashboard from './Components/HotelDashboard';
// import Customer from './Components/Customer';
// // import HotelHomePage from './Components/HotelHomePage';
// // import App from './App';
// import reportWebVitals from './reportWebVitals';
// // import App from './App';
// import Sidebar from './Components/Sidebar';
// import Rooms from './pages/Rooms';
// import BookingForm from './pages/BookingForm';
// import RoomManager from './pages/RoomManager';
 
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
  
//    <BrowserRouter>
//     <Sidebar />

//   </BrowserRouter>
//   </React.StrictMode>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import Sidebar from './Components/Sidebar';
import BookingForm from './pages/BookingForm';
import RoomManager from './pages/RoomManager';
import LoginForm from './pages/LoginForm';
import Customer from './Components/Customer';
import reportWebVitals from './reportWebVitals';
import HotelDashboard from './pages/HotelDashboard';
import EmployeeManager from './pages/EmployeeManager';
import Logout from './pages/Logout';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HotelDashboard />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/rooms" element={<RoomManager />} />
            <Route path="/customers" element={<Customer />} />
            <Route path="/employees" element={<EmployeeManager />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
