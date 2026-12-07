import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Register from "../pages/Register/Register";

import { useState } from "react";

import Home from "../pages/Home/Home";


import Portfolio from "../pages/Portfolio/Portfolio";
import Contact from "../pages/Contact/Contact";
import NotFound from "../pages/NotFound/NotFound";

import ProtectedRoute from "./ProtectedRoute";

import Dashboard from "../pages/Dashbaord/Dashboard";
import Login from "../pages/Login/Login";
import AdminLogin from "../pages/AdminLogin/AdminLogin";

import PublicRoute from "./PublicRoute";
import About from "../pages/About/About";
import Skill from "../pages/Services/Skills";

// adfdf

import UserChat from "../features/user/pages/UserChat";
import NewBooking from "../features/user/pages/NewBooking";
import UserLayout from "../features/user/UserLayout";
import UserBookings from "../features/user/pages/UserBookings";
import Header from "../pages/Home/Heading/Heading";

import MenuLayer from "../pages/Home/MenuOptions/MenuLayer/MenuLayer";
// function Home() {
//   return (
//     <main>
//       <h1>Meet Pritam</h1>
//       <p>Portfolio and time-booking platform.</p>
//     </main>
//   );
// }

function DefaultLayout() {


  const  [isOpen, setIsOpen]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false);

function handleMenuToggle() {
    setIsOpen(!isOpen);
  };


  return (
    <>

      <Header layer_handler={handleMenuToggle} menuOpen={isOpen} />
      <MenuLayer variant="overlay"  isOnePage={isOpen}  setisOnePage={setIsOpen} />

      <Outlet />
    </>
  );
}

function AppRoutes() {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/services" element={<Services />} />

    //     <Route element={<PublicRoute />}>
    //       <Route path="/login" element={<Login />} />
    //     <Route path="/register" element={<Register />} />

    //     </Route>



    //     <Route path="/dashboard" element={<ProtectedRoute />}>
    //           <Route index element={<Dashboard />} />

    //     </Route>


    //     {/* Protected user area with shared bottom navigation */}
    //     <Route path="/book-my-time" element={<ProtectedRoute />}>
    //       <Route element={<UserLayout />}>
    //         <Route
    //           index
    //           element={<Navigate to="/book-my-time/new" replace />}
    //         />

    //         <Route path="bookings" element={<UserBookings />} />
    //         <Route path="new" element={<NewBooking />} />
    //         <Route path="chat" element={<UserChat />} />

    //       </Route>
    //     </Route>

    //     {/* Keep the previous chat URL working */}
    //     <Route
    //       path="/chat-with-me"
    //       element={
    //         <ProtectedRoute />
    //       }
    //     >
    //       <Route
    //         index
    //         element={<Navigate to="/book-my-time/chat" replace />}
    //       />
    //     </Route>


    //      <Route path="/book-my-time" element={<ProtectedRoute />}>
    //           <Route index element={<BookMyTime />} />
    //     </Route>

    //     <Route path="/chat-with-me" element={ <ProtectedRoute />}>
    //       <Route index element={<BookMyTime />} />
    //     </Route>

    //     <Route path="/portfolio" element={<Portfolio />} />
    //     <Route path="/contact" element={<Contact />} />

    //     <Route path="*" element={<NotFound />} />
    //   </Routes>
    // </BrowserRouter>

     <BrowserRouter>




      <Routes>
        {/* Default layout for public pages */}
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skill />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Authentication */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Existing dashboard */}
        <Route path="/dashboard" element={<ProtectedRoute />}>
          <Route index element={<Dashboard />} />
        </Route>

        {/* Protected user area with shared bottom navigation */}
        <Route path="/book-my-time" element={<ProtectedRoute />}>
          <Route element={<UserLayout />}>
            <Route
              index
              element={<Navigate to="/book-my-time/new" replace />}
            />

            <Route path="bookings" element={<UserBookings />} />
            <Route path="new" element={<NewBooking />} />
            <Route path="chat" element={<UserChat />} />
          </Route>
        </Route>

        {/* Keep the previous chat URL working */}
        <Route
          path="/chat-with-me"
          element={
            <ProtectedRoute />
          }
        >
          <Route
            index
            element={<Navigate to="/book-my-time/chat" replace />}
          />
        </Route>

        {/* Not found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;