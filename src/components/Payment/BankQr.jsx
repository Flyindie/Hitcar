import React, { useContext } from 'react'
import './BankQr.css'
import { ChevronRight, X } from 'lucide-react'
import { PaymentContext } from '../../context/PaymentsContext'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router'
// import { PaymentContext } from '../andyComponents2/SelectPayment'
const BankQr = () => {
    const {openPayment2,setOpenPayment2,banksl,price,bookingId,location,car,locate,carDetail,  isFormBooking} = useContext(PaymentContext)
    const navigate = useNavigate()
     const close = () => {
        setOpenPayment2(false)
    }

  return (
      <div className="qrcode-container">
                <div className="payment-header">
                    <div className="logo">
                        <img src="/img/pl.svg" alt="" />
                        <X size={14} onClick={close} />
                    </div>
                    <h1 className="price">THB {price}</h1>
                    <p className='time-payment'>Please complete the transfer before 15:11</p>

                    <div className="back-selected">
                        <span>Selected Bank</span>
                        <span>{banksl.name} <img src={`${banksl.img}`} alt="" /></span>
                    </div>
                   
                    <div className="con-img">
                        <img src="/img/qr.svg" alt="" />
                        <span>Scan QR Code</span>
                    </div>
                    <div className="confirm-box">
                        <p>No payment confirmation received? Confirm payment manually.</p>
                        <button onClick={async () => {
                            try {
                                console.log("Booking ID in BankQr:", bookingId || bookingIdLocate);
                                // Update booking status to 'upcoming' when user confirms manually
                                await axios.put('http://localhost:3000/auth/booking/edit', {
                                    booking_id: bookingId || bookingIdLocate,
                                    booking_status: "Completed"
                                }, { withCredentials: true });
                                close();
                                // Show success message and navigate to BookingConfirmed page with booking details
                                Swal.fire({
                                    title: "Payment Confirmed",
                                    text: "Your booking status has been updated",
                                    icon: "success"
                                }).then(() => {
                                    if(isFormBooking) {
                                       navigate("/my-booking")
                                    } else {
                                         navigate('/confirm', {
                                        state: {
                                            car: car || carDetail,
                                            locate: locate || location?.locate || location,
                                            bookingIdLocate: bookingId,
                                            price: price,
                                            driver: carDetail
                                        }
                                    });
                                    }
                                });
                            } catch (err) {
                                console.error("Error updating booking status:", err);
                                Swal.fire({
                                    title: "Error",
                                    text: "Failed to confirm payment. Please try again.",
                                    icon: "error"
                                });
                            }
                        }}>
                            Confirm payment manually.
                        </button>
                    </div>
                    <div className="details-payment">
                        <span className='txt-qr'>How to Pay With a QR Code</span>
                    <p>1. Save the QR Code above, then open your mobile banking app or e-wallet that supports QR payments.</p>
                    <p>2. Upload the QR Code: In your app, find the image icon at the top or bottom of the screen to upload the saved
                        QR code from your gallery.</p>
                    <p>3. Scan the QR Code: If you're using a different device, simply scan the QR code directly.</p>
                    <p>4. Confirm Payment: Once the payment is successful, your booking will be automatically confirmed. You can
                        check your booking status on the "Booking" page.</p>
                    </div>
                </div>
            </div>
  )
}

export default BankQr