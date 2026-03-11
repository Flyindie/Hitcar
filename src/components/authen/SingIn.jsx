import React, { useContext, useEffect, useState } from "react";
import "./SingIn.css";
import axios from "axios";

import Loading from "../Loading";
import Swal from "sweetalert2";
import { ProviderContext } from "../../main";

const SingIn = () => {
  const closeImg = "/img/symbol/X.svg";
  const [account, setAccount] = useState({ email: "", password: "" });
  const {
    checkLogin,
    setCheckLogin,
    openSignIn,
    setOpenSignIn,
    openSignUp,
    setOpenSignUp,
    setProfileData,
  } = useContext(ProviderContext);

  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    // ตรวจสอบว่ามีการกรอกข้อมูลครบหรือไม่
    if (!account.email || !account.password) {
      Swal.fire({
        title: "กรุณากรอกข้อมูลให้ครบ",
        text: "โปรดกรอกทั้งอีเมลและรหัสผ่าน",
        icon: "warning",
      });
      return;
    }

    try {
      setIsLoading(true); // ✅ เริ่มโหลดก่อนส่ง request
      const res = await axios.post(
        "http://localhost:3000/auth/users/login",
        account,
        { withCredentials: true },
      );

      setCheckLogin(res.data.login);

      if (res.data.login) {
        // ✅ Set profile data from login response
        if (res.data.user) {
          setProfileData({
            ...res.data.user,
            login: true,
          });
        }

        Swal.fire({
          title: "เข้าสู่ระบบสำเร็จ",
          text:
            res.data.user?.status === "Admin"
              ? "ยินดีต้อนรับ Admin"
              : "ยินดีต้อนรับเข้าสู่ระบบ",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        // Close modal after short delay
        setTimeout(() => {
          setOpenSignIn(false);
        }, 1500);
      } else {
        Swal.fire({
          title: "ไม่สามารถเข้าสู่ระบบได้",
          text: res.data.message || "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
          icon: "error",
        });
      }

      // Store token if provided (though cookie is already set)
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
    } catch (err) {
      console.error("Login error:", err);
      Swal.fire({
        title: "เกิดข้อผิดพลาด",
        text:
          err.response?.data?.message ||
          "ไม่สามารถเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง",
        icon: "error",
      });
    } finally {
      setIsLoading(false); // ✅ ปิดโหลดหลังเสร็จหรือ error
    }
  };
  return (
    <div
      className="singin-background-div"
      data-aos="fade-down"
      data-aos-once="true"
    >
      <div className="singin-background">
        <div className="singin-flex-right">
          <img
            src={closeImg}
            className="singin-close-btn"
            onClick={() => setOpenSignIn(false)}
          />
        </div>
        <h1 className="singin-header">Sign In</h1>
        <div className="singin-textBox">
          <span className="singin-label">Email</span>
          <input
            className="singin-placeholder"
            value={account.email}
            onChange={(e) => setAccount({ ...account, email: e.target.value })}
            type="email"
            placeholder="Please enter an email address"
          />
        </div>
        <div className="singin-textBox">
          <span className="singin-label">Password</span>
          <input
            className="singin-placeholder"
            value={account.password}
            onChange={(e) =>
              setAccount({ ...account, password: e.target.value })
            }
            type="password"
            placeholder="Please enter your password"
          />
        </div>

        <button className="singin-button" onClick={handleSignIn}>
          {isLoading && <Loading />}
          {!isLoading && <p>Sign In</p>}
        </button>
        <div className="singin-createAccount">
          <span>Don&rsquo;t have an account?</span>
          <a onClick={() => setOpenSignUp(true) || setOpenSignIn(false)}>
            Create one
          </a>
        </div>
        <p className="singin-paragraph">
          By signing or registering, you are deemed to have agreed to the
          HitCar.com <a href="">Terms and Conditions</a> and{" "}
          <a href="">Privacy Statement</a>.
        </p>
      </div>
    </div>
  );
};

export default SingIn;
