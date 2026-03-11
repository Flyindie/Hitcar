import React, { useContext, useEffect, useEffectEvent, useState } from 'react'
import './CreateAccount.css'
import { ProviderContext } from '../../main'
import axios from 'axios'
import Swal from 'sweetalert2'

const CreateAccount = () => {
    const closeImg = '/img/symbol/X.svg'
    const leftVecterImg = '/img/symbol/LeftVecter.svg'
    const { openSignUp, setOpenSignUp, setOpenSignIn } = useContext(ProviderContext)
    const [account, setAccount] = useState({ email: '', password: "" })

    useEffect(() => {
        (async () => {

        })()
    }, [])

    const handleCreateAccount = async (e) => {
        e.preventDefault();
        // ตรวจสอบว่ามีการกรอกข้อมูลครบหรือไม่
        if (!account.email || !account.password) {
            Swal.fire({
                title: "กรุณากรอกข้อมูลให้ครบ",
                text: "โปรดกรอกทั้งอีเมลและรหัสผ่าน",
                icon: "warning"
            });
            return;
        }
        try {
            const res = await axios.post("http://localhost:3000/auth/users/register", account, { withCredentials: true })
            console.log(res.status);
            if (res.status === 201) {
                Swal.fire({
                    title: "สมัครสมาชิกสำเร็จ",
                    text: "ยินดีต้อนรับเข้าสู่ระบบ",
                    icon: "success"
                });
                // เมื่อสมัครสำเร็จ อาจจะ redirect หรือทำการ login อัตโนมัติต่อไป
                setOpenSignUp(false);
            } else if (res.status === 409) {
                Swal.fire({
                    title: "ไม่สามารถสมัครสมาชิกได้",
                    text: "อีเมลนี้ถูกใช้งานแล้ว หรือข้อมูลไม่ถูกต้องตามเงื่อนไข",
                    icon: "error"
                });
            } else {
                Swal.fire({
                    title: "เกิดข้อผิดพลาด",
                    text: "ไม่สามารถดำเนินการได้ กรุณาลองใหม่อีกครั้ง",
                    icon: "error"
                });
            }
        } catch (err) {
            Swal.fire({
                title: "เกิดข้อผิดพลาด",
                text: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
                icon: "error"
            })
        }
    }
    return (
        <div data-aos="fade-down" data-aos-once="true" style={{ height: "100vh" }}>
            <form className='createAccount-background'onSubmit={handleCreateAccount} >
                <div className='createAccount-symbolBox'>
                    <img src={leftVecterImg} alt="" onClick={() => setOpenSignUp(false) || setOpenSignIn(true)} />
                    <img src={closeImg} alt="" onClick={() => setOpenSignUp(false)} />
                </div>
                <h1 className='createAccount-header'>Create an account</h1>
                <div className='createAccount-textBox'>
                    <span className='createAccount-label'>Email</span>
                    <input onChange={(e) => setAccount({ ...account, email: e.target.value })} value={account.email} className='createAccount-placeholder' type='email' placeholder='Please enter an email address' />
                </div>
                <div className='createAccount-textBox'>
                    <span className='createAccount-label'>Password</span>
                    <input onChange={(e) => setAccount({ ...account, password: e.target.value })} value={account.password} className='createAccount-placeholder' type="password" placeholder='Please enter your password' />
                </div>
                <p className='createAccount-message'>Password needs to be at least 8 characters, including letters,numbers, and symbols</p>
                <button type='submit'  className='createAccount-button' >Register and Sign In</button>
                <p className='createAccount-paragraph'>
                    By signing or registering, you are deemed to have agreed to the HitCar.com <a href="">Terms and Conditions</a> and <a href="">Privacy Statement</a>.
                </p>
            </form>
        </div>
    )
}

export default CreateAccount