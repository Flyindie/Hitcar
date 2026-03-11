// main.jsx
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import App from "./App";
import Shop from "./components/page2/Shop";
import Details from "./components/CarDetail/Details";
import SelectPayment from "./components/andyComponents2/SelectPayment";
import MyBookings from "./components/andyComponents2/MyBookings";
import BookingConfirmed from "./components/bookingConfirmedPage/BookingConfirmed";
import MemberAccount from "./components/memberProfilePage/MemberAccount";

// Admin Pages
import AdminList from "./components/adminListPage/AdminList";
import AdminBookings from "./components/adminBookingsPage/AdminBookings";
import AdminMembers from "./components/adminMembersPage/AdminMembers";
import AdminRenters from "./components/adminRentersPage/AdminRenters";
import AdminCars from "./components/adminCarsPage/AdminCars";
import AdminAccount from "./components/adminProfilePage/AdminAccount";

import AOS from "aos";
import "aos/dist/aos.css"; // อย่าลืมนำเข้าไฟล์ CSS ของ AOS

// ย้าย Context มาที่นี่แทน
export const ProviderContext = createContext(); // แก้ plug in เป็น ProviderContext

function MainApp() {
  const [checkLogin, setCheckLogin] = useState(false);
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openSignUp, setOpenSignUp] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [editShow, setEditShow] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 100, // เริ่ม animation เมื่อห่างจากขอบ viewport 100px
    });

    // Refresh AOS เมื่อ scroll
    window.addEventListener("scroll", () => {
      AOS.refresh();
    });

    return () => {
      window.removeEventListener("scroll", () => {
        AOS.refresh();
      });
    };
  }, []);

  const router = createBrowserRouter([
    // User Routes
    { path: "/", element: <App /> },
    { path: "/shop", element: <Shop /> },
    { path: "/detail", element: <Details /> },
    { path: "/payments", element: <SelectPayment /> },
    { path: "/my-booking", element: <MyBookings /> },
    { path: "/confirm", element: <BookingConfirmed /> },
    { path: "/my-account", element: <MemberAccount /> },

    // Admin Routes
    { path: "/admin", element: <AdminList /> },
    { path: "/admin/bookings", element: <AdminBookings /> },
    { path: "/admin/members", element: <AdminMembers /> },
    { path: "/admin/renters", element: <AdminRenters /> },
    { path: "/admin/cars", element: <AdminCars /> },
    { path: "/admin/account", element: <AdminAccount /> },
  ]);

  return (
    <ProviderContext.Provider
      value={{
        checkLogin,
        setCheckLogin,
        openSignIn,
        setOpenSignIn,
        openSignUp,
        setOpenSignUp,
        profileData,
        setProfileData,
        editShow,
        setEditShow,
      }}
    >
      <RouterProvider router={router} />
    </ProviderContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<MainApp />);
