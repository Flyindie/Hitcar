import { createContext, useEffect, useRef, useState } from 'react'
import { ChevronRight, X, ChevronDown } from 'lucide-react'
import './../CarDetail/NavbarDetails.css'

import './SelectPayment.css'
import BankQr from '../Payment/BankQr'
import PromptpayQr from '../Payment/PromptpayQr'
import NavbarDetails from '../CarDetail/NavbarDetails'
import { useLocation } from 'react-router'
import { PaymentContext } from '../../context/PaymentsContext'
import Footer from '../Footer'


function SelectPayment() {
    const cardImg = './img/payment/cards logo.svg'
    const bankImg = './img/payment/banks logo.svg'
    const promppayImg = './img/payment/promptpay logo.svg'

    const checkedPaymentSelectedRef1 = useRef(false)
    const checkedPaymentSelectedReF2 = useRef(false)
    const checkedPaymentSelectedRef3 = useRef(false)

    const [openPayment1, setOpenPayment1] = useState(false)
    const [openBankSelected, setOPenBankSelected] = useState(false)

    const [openPayment2, setOpenPayment2] = useState(false)
    const [openPayment3, setOpenPayment3] = useState(false)

    const location = useLocation()
        const { price, bookingIdLocate, car, locate: locateState, carDetail,isFormBooking } = location.state || {}
        console.log(price)

    const bank = [
        { img: "/img/k.svg", name: "Kasikorn Bank" },
        { img: "/img/ay.svg", name: "Bank of Ayudaya" },
    ]

    const [showBank, setShowBank] = useState(false)
    const [banksl,setBanksl] = useState(bank[0])

    const isCheckedPayment = () => {
        setOpenPayment1(checkedPaymentSelectedRef1.current.checked)
        setOPenBankSelected(checkedPaymentSelectedReF2.current.checked)
    }
    const nextPayment = (e) => {
        e.preventDefault()
        if (checkedPaymentSelectedRef3.current.checked) setOpenPayment3(true)
        if (checkedPaymentSelectedReF2.current.checked) setOpenPayment2(true)

    }


    return (
        <PaymentContext.Provider value={{ 
            openPayment3, 
            setOpenPayment3, 
            openPayment2, 
            setOpenPayment2,
            banksl,
            price,
            bookingId: bookingIdLocate,
            car: car,
            locate: locateState,
            carDetail: carDetail,
            location: location.state,
            isFormBooking
        }}>
            <div className='h-con'>
                {openPayment3 && <PromptpayQr />}
                {openPayment2 && <BankQr />}
                <div className='nav-detail nav1'>
                    <div className="detail-title">
                        <NavbarDetails/>
                    </div>
                </div>
                <div className="center-payments-box">
                    <div className='SelectPayment-background'>
                        <form className='form-Select-Method' onSubmit={nextPayment} data-aos="fade-right">
                            <div className='Select-Method'>
                                <div className='Select-Method-container'>
                                    <div className='Select-Method-header'>
                                        <h1>Select a Payment Method</h1>
                                        <div>
                                            <span className='Select-Method-p'>Please secure your booking within</span>
                                            <span className='Select-Method-time'>00:30:30</span>
                                        </div>
                                    </div>
                                    <div className='checkbox-Form'>
                                        <div className="form-container">
                                            <div className='checkbox-Payment'>
                                                <div className='checkbox-header'>
                                                    <input type="radio" onClick={isCheckedPayment} ref={checkedPaymentSelectedRef1} name='payment' value='Card'></input>New Credit/debit Card
                                                </div>
                                                <img className='checkbox-img' src={cardImg}></img>
                                            </div>
                                            {openPayment1 &&
                                                <div className='show-payment'>
                                                    <input placeholder='Card Number' className='card-number' type="text" />
                                                    <input placeholder='Card Holder Name' className='card-number' type="text" />
                                                    <div style={{ display: 'flex', justifyContent: "center", alignContent: "center", gap: "20px" }}>
                                                        <input placeholder='Expired Date' className='card-number' type="text" />
                                                        <div className="card-img card-number" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                                            <input placeholder='CVV/CVC' style={{ outline: "none", border: 0, fontSize: 20, width: "80%" }} type="text" />
                                                            <img src="/img/card.svg" alt="" />
                                                        </div>
                                                    </div>
                                                </div>
                                            }
                                        </div>
                                        <div className="form-container">
                                            <div className='checkbox-Payment'>
                                                <div className='checkbox-header'>
                                                    <input onClick={isCheckedPayment} ref={checkedPaymentSelectedReF2} type="radio" name='payment' value='Bank'></input>Bank Transfer
                                                </div>
                                                <img className='checkbox-img' src={bankImg}></img>
                                            </div>
                                            {openBankSelected &&
                                                <div className='bank-container'>
                                                    <div className="bank-selected">
                                                        <div className="bank-name">
                                                            <img src={`${banksl.img}`} alt="" />
                                                            <p>{banksl.name}</p>
                                                        </div>
                                                        <ChevronDown onClick={() => setShowBank((prev) => !prev)} />
                                                        {showBank &&
                                                            <div className="bank-list">
                                                                {bank.map((b, index) => {
                                                                    return (
                                                                        <div key={index} className="list" onClick={()=>setBanksl(b) || setShowBank(false)}>
                                                                            <img src={`${b.img}`} alt="" />
                                                                            <p>{b.name}</p>
                                                                        </div>
                                                                    )
                                                                })}
                                                            </div>
                                                        }
                                                    </div>
                                                </div>
                                            }
                                        </div>
                                        <div className="form-container">
                                            <div className='checkbox-Payment last-checkbox-Payment'>
                                                <div className='checkbox-header'>
                                                    <input onClick={isCheckedPayment} ref={checkedPaymentSelectedRef3} type="radio" name='payment' value='QrCode'></input>
                                                    <div>
                                                        QR PrompPay <p>Scan to pay using a banking app</p>
                                                    </div>
                                                </div>
                                                <img className='checkbox-img' src={promppayImg}></img>
                                            </div>

                                        </div> 
                                    </div>
                                </div>
                            </div> 
                            <button className='Payment-submit' type='submit'>Pay THB 335.81</button>
                        </form>
                        <div className='bookPrice' data-aos="fade-up">
                            <div className='bookPrice-container'>
                                <div className='bookPrice-topSide'>
                                    <h2 className='bookPrice-header'>Car rental payment</h2>
                                </div>
                                <div className='total-bookPrice'>
                                    <h3>Total</h3>
                                    <h4>THB {price}</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer/>
            </div>
        </PaymentContext.Provider>
    )
}

export default SelectPayment