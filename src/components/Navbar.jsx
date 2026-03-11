import { use, useContext, useEffect, useState } from "react";
import "./Navbar.css";

import axios from "axios";
import { ProviderContext } from "../main";
import SingIn from "./authen/SingIn";
import CreateAccount from "./authen/CreateAccount";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

function Navbar() {
  const {
    checkLogin,
    setCheckLogin,
    openSignIn,
    setOpenSignIn,
    openSignUp,
    setOpenSignUp,
    profileData,
    setProfileData,
  } = useContext(ProviderContext);
  const [openProfile, setOpenProfile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/auth/users", {
          withCredentials: true,
        });
        const data = res.data.login;

        if (data) {
          // update shared profile data in context
          setProfileData(res.data);
          setCheckLogin(true);
        } else {
          // Token หมดอายุหรือไม่ valid
          setProfileData(null);
          setCheckLogin(false);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        // Error = ไม่ได้ login หรือ token หมดอายุ
        setProfileData(null);
        setCheckLogin(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    if (openSignIn || openSignUp) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [openSignIn, openSignUp]);

  const gotoMyAccount = () => {
    if(profileData?.status === "Admin"){
      navigate("/admin/account");
    }
    else{
      navigate("/my-account");
    }
  };

  return (
    <div className="navbar">
      {openSignIn && (
        <div className="signIn">
          <SingIn />
        </div>
      )}
      {openSignUp && (
        <div className="signIn">
          <CreateAccount />
        </div>
      )}
      <div className="navbar-list">
        <Link className="header" to="/">
          Hit
          <span className="header" style={{ color: "#FFCC00" }}>
            Car
          </span>
        </Link>

        <div className="navbar-menu">
          <div className="menu-group">
            <img src="/img/country.svg" alt="" />
            <span>| THB</span>
          </div>

          {!checkLogin && (
            <div className="btn-login" onClick={() => setOpenSignIn(true)}>
              <button>Sign In</button>
            </div>
          )}
          {checkLogin && (
            <div className="menu-group g">
              <button
                className="profile-btn"
                onClick={() => setOpenProfile((prev) => !prev)}
              >
                <img
                  src={
                    profileData?.img_path
                      ? `http://localhost:3000/${profileData.img_path}`
                      : "/img/profile.svg"
                  }
                  alt="Profile"
                  style={{
                    width: "57px",
                    height: "57px",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              </button>
              {openProfile && (
                <div className="dropdown-setting">
                  <div className="profile">
                    <img
                      src={
                        profileData?.img_path
                          ? `http://localhost:3000/${profileData.img_path}`
                          : "/img/profile.svg"
                      }
                      alt="Profile"
                      style={{
                        width: "57px",
                        height: "57px",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                    <h1>
                      {profileData?.display_name ||
                        profileData?.name ||
                        "No Name"}
                    </h1>
                  </div>

                  {/* Admin Button - แสดงเฉพาะเมื่อ status เป็น Admin */}
                  {profileData?.status === "Admin" && (
                    <div
                      className="list-st admin-menu"
                      onClick={() => {
                        navigate("/admin/bookings");
                        setOpenProfile(false);
                      }}
                    >
                      <img src="/img/symbol/Admin.svg" alt="" />
                      <h1>Admin Dashboard</h1>
                    </div>
                  )}

                  
                  <div className="list-st" onClick={gotoMyAccount}>
                    <img src="/img/symbol/Member.svg" alt="" />
                    <h1>ME</h1>
                  </div>
                  <div
                    className="sign-out"
                    onClick={async () => {
                      try {
                        await axios.get(
                          "http://localhost:3000/auth/users/logout",
                          { withCredentials: true },
                        );
                        setCheckLogin(false);
                        setProfileData(null);
                        setOpenProfile(false);
                        navigate("/");
                        Swal.fire({
                          title: "Logged out",
                          text: "You have been signed out.",
                          icon: "success",
                          timer: 1500,
                          showConfirmButton: false,
                        });
                      } catch (err) {
                        Swal.fire({
                          title: "Logout failed",
                          text: "Unable to logout. Please try again.",
                          icon: "error",
                        });
                      }
                    }}
                  >
                    <h1>Sign Out</h1>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
