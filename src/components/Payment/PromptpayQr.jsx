import React, { useContext } from 'react'
import { ChevronRight, X } from 'lucide-react'
import './PromptPayQr.css'
import { PaymentContext } from '../../context/PaymentsContext'
// import { PaymentContext } from '../andyComponents2/SelectPayment'

const PromptpayQr = () => {
    const {openPayment3,openPayment1,setOpenPayment3} = useContext(PaymentContext)

    const close = () => {
        setOpenPayment3(false)
    }
  return (
    <div className="payment-modal-overlay">
        <div className="payment-card">
            <div className="header-logo-section">
                <img src="/img/pl.svg" alt="" />
                <X onClick={close} size={14} />
            </div>
            <h1 className="payment-amount">THB 335.81</h1>
            <p className='payment-time-limit'>Please complete the transfer before 15:11</p>

            <div className="qr-code-section">
                <img src="/img/qr.svg" alt="" />
                <span>Scan QR Code</span>
            </div>

            <div className="payment-instructions">
                <span className='instruction-title'>How to Pay With a QR Code</span>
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

export default PromptpayQr