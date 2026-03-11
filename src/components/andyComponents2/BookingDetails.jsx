import { useMemo } from 'react'

import "./BookingDetails.css"

function BookingDetails({ booking = {}, onPayNow = () => { }, onCancel = () => { }, airport = {} }) {
    const clipBoard = '/img/symbol/clipBoard.svg'
    const carIcon = '/img/symbol/Caricon.svg'

    const createdAt = useMemo(() => {
        if (!booking.created_at) return ''
        try {
            return new Date(booking.created_at).toLocaleString()
        } catch (e) {
            return booking.created_at
        }
    }, [booking.created_at])

    const handleCopy = () => {
        const id = booking.booking_id || ''
        if (id && navigator.clipboard) navigator.clipboard.writeText(id)
    }

    const formatDateFromDateOnly = (s) => {
        if (!s) return '—'
        // If format is YYYY-MM-DD (date-only), construct local date to avoid timezone shift
        const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(s)
        try {
            if (isoDateOnly) {
                const [y, m, d] = s.split('-').map(Number)
                return new Date(y, m - 1, d).toLocaleDateString()
            }
            const dt = new Date(s)
            return isNaN(dt) ? s : dt.toLocaleDateString()
        } catch (e) {
            return s
        }
    }

    return (
        <div className='BookingDetails-background'>
            <div className='BookingDetails-header'>
                <div className='BookingDetails-headerDetail'>
                    <img className='Booking-header-car' src={carIcon} alt="car" />
                    <span>Booking No. </span>
                    <a href="#">{booking.booking_id ?? '—'}</a>
                    <img className='Booking-ClipBoard-Img' src={clipBoard} onClick={handleCopy} alt="copy" />
                    <span>Booking Date: {createdAt}</span>
                </div>
                <div className={`booking-status ${booking.booking_status.toUpperCase()}`}>{(booking.booking_status || '').toUpperCase()}</div>
            </div>

            <div className='BookingDetails-container'>
                <div className='BookingDetails-airport'>
                    <h2>{booking.pickup_location || 'Airport Name'}</h2>
                    <h3>{booking.total_price ? `THB ${booking.total_price}` : 'THB —'}</h3>
                </div>

                <div className='BookingDetails-info'>
                    <div className='BookingDetails-info-cell'>
                        <h3>Pick-up Date</h3>
                        <p>{formatDateFromDateOnly(booking.pickup_date)}</p>
                    </div>
                    <div className='BookingDetails-info-cell'>
                        <h3>Pick-up Address</h3>
                        <p>{airport.airport_name}, {airport.country} , {airport.states}</p>
                    </div>
                    <div className='BookingDetails-info-cell'>
                        <h3>Renter</h3>
                        <p>{booking.name} {booking.surname}</p>
                    </div>
                    <div className='BookingDetails-info-cell'>
                        <h3>Drop-off Date</h3>
                        <p>{formatDateFromDateOnly(booking.dropoff_date)}</p>
                    </div>
                    <div className='BookingDetails-info-cell'>
                        <h3>Drop-off Address</h3>
                        <p>{airport.airport_name}, {airport.country} , {airport.states}</p>
                    </div>
                </div>

                <div className='BookingDetails-buttons'>
                   
                    {booking.booking_status.toUpperCase() === 'AWAITING PAYMENT' && (
                        <div className='pay-bar'>
                            <button className='BookingDetails-cancel' onClick={() => onCancel(booking.booking_id)}>Cancel</button>
                            <button className='BookingDetails-payNow' onClick={() => onPayNow(booking.booking_id, booking.total_price)}>Pay Now</button>
                        </div>
                    )}
                   
                </div>
            </div>
        </div>
    )
}

export default BookingDetails