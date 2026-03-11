import { use, useEffect, useState } from 'react'
import './BookingInfo.CSS'
import { useLocation, useNavigate } from 'react-router'

function BookingInfo() {

    const condition = '/img/symbol/condition.svg'
    const carImg = '/img/cars/car pic2.svg'
    const disabled = '/img/symbol/disabled.svg'
    const bag = '/img/symbol/bag.svg'
    const carDor = '/img/symbol/car-dor.svg'
    const autoM = '/img/symbol/Automatic.svg'

    const blueClipboard = '/img/symbol/goldClipBoard.svg'

    const halfArrow = '/img/symbol/half arrow.svg'
    const positionCarImg = '/img/symbol/Frame 5010.svg'
    const goldTriangle = '/img/symbol/goldTriangle.svg'

    const location = useLocation()

    const { car, locate, bookingIdLocate, price, driver, carDetail } = location.state || {}

    const formatDateFromDateOnly = (s) => {
        if (!s) return '—'
        const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(s)
        try {
            if (isoDateOnly) {
                const [y, m, d] = s.split('-').map(Number)
                return new Date(y, m - 1, d).toLocaleDateString()
            }
            const currentYear = new Date().getFullYear()
            const dt = new Date(`${s}, ${currentYear}`)
            return isNaN(dt) ? s : dt.toLocaleDateString()
        } catch (e) {
            return s
        }
    }

    const formatDateTime = (dateStr, timeStr) => {
        const datePart = formatDateFromDateOnly(dateStr)
        if (!datePart && !timeStr) return '—'
        return `${datePart}${timeStr ? '   ' + timeStr : ''}`
    }

    const calculateDays = (dLeft, dRight) => {
        if (!dLeft || !dRight) return 1
        try {
            const parse = (s) => {
                if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
                    const [y, m, d] = s.split('-').map(Number)
                    return new Date(y, m - 1, d)
                }
                const currentYear = new Date().getFullYear()
                return new Date(`${s}, ${currentYear}`)
            }
            const start = parse(dLeft)
            const end = parse(dRight)
            const diff = Math.abs(end - start)
            const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
            return days || 1
        } catch (e) {
            return 1
        }
    }
    const days = calculateDays(locate?.location?.dateLeft, locate?.location?.dateRight)
    const perDay = Number(car?.price_per_day) || Number(price) || 0
    const totalPrice = Number(price) || (perDay * days)


    const navigate = useNavigate()

    return (
        <div className='car-container-page'>
            <div className="grid-left" data-aos="fade-up">
                <div className='box-bt'>
                    <div className='CarDetail-container'>
                        <h1 className='booking-confirmed'>Booking Confirmed</h1>
                        <p className='bookingCF-Header bookingCF-Info'>Your booking has been successfully completed. Thank you for using HitCar.com</p>
                        <div className='bookingCF-container'>
                            <span className='gray-subHeader'>Booking no.</span>
                            <span className='bookingCF-Info'>{bookingIdLocate}</span>
                            <img className='bookingCF-img' src={blueClipboard}/>
                            <div className='bookingCF-pin-container'>
                                {/* <span className='bookingCF-pin'>PIN: 7126</span> */}
                                <span className='bookingCF-Info'>&#40;do not disclose&#41;</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='box-bt'>
                    <div className='CarDetail-container'>
                        <div className='carHeader'>
                            <div className='carType'>
                                <p>Intermediate car</p>
                            </div>
                            <p className='carName'>{car.car_brand} {car.name_model}</p>
                            <img src={condition} />
                        </div>
                        <div className='carInfo'>
                            <img className='CarDetail-img' src={carImg} />
                            <div className='carInfo-detail'>
                                <img src={disabled} />
                                <span>{car.seats}</span>
                            </div>
                            <div className='carInfo-detail'>
                                <img src={bag} />
                                <span>{car.baggage}</span>
                            </div>
                            <div className='carInfo-detail'>
                                <img src={carDor} />
                                <span>{car.door}</span>
                            </div>
                            <div className='carInfo-detail'>
                                <img src={autoM} />
                                <span>{car.gear}</span>
                            </div>
                        </div>
                    </div>

                </div>
                <div className='Pickup-Dropoff box-bt'>
                    <div className='newPickup-container flex-colum'>
                        <div>
                            <p className='gray-subHeader'>Pick-up &#40;branch's local time&#41;</p>
                            <h3 className='newPicup-date'>{formatDateTime(locate?.location?.dateLeft, locate?.location?.timeLeft)}</h3>
                        </div>
                        <div className='newPickup-center'>
                            <p className='gray-subHeader'>3 days</p>
                            <img src={halfArrow}/>
                        </div>
                        <div className='newPickup-drop-off'>
                            <p className='gray-subHeader'>Drop-off &#40;branch's local time&#41;</p>
                            <h3 className='newPicup-date'>{formatDateTime(locate?.location?.dateRight, locate?.location?.timeRight)}</h3>
                        </div>
                    </div>
                    <div className='Pickup-container-two'>
                        <img src={positionCarImg}/>
                        <span className='black-subHeader'>Pick-up & drop-off locations</span>
                        <span className='pickup-title'>{locate?.location?.name || locate?.location?.airport_name || locate?.location?.country || 'Airport Name'}</span>
                    </div>
                    <div className='Pickup-container-two'>
                        <span className='black-subHeader'>Getting there</span>
                        <span className='pickup-title'>Near the airport, free shuttle bus</span>
                    </div>
                    <div className='Pickup-container-two'>
                        <span className='black-subHeader'>Business Hours</span>
                        <span className='pickup-title'>{locate?.location?.business_hour || '—'}</span>
                    </div>
                    <div className='Pickup-container-two'>
                        <p>If your flight is delayed, your car will be held until 12:00 on the day of pick-up</p>
                        <img src={goldTriangle}/>
                    </div>
                </div>
                <div className='bookingInfo-details-container'>
                    <h2 className='bookingInfo-details-header'>Booking details</h2>
                    <div className='bookingInfo-details-grid'>
                        <div>
                            <span className='bookingInfo-subHeader'>Driver&rsquo;s name</span>
                            <span className='bookingInfo-info'>{(driver?.name || carDetail?.name) ?? '—'} {(driver?.surname || carDetail?.surname) ?? ''}</span>
                        </div>
                        <div>
                            <span className='bookingInfo-subHeader'>Email</span>
                            <span className='bookingInfo-info'>{(driver?.email || carDetail?.email) ?? '—'}</span>
                        </div>
                        <div>
                            <span className='bookingInfo-subHeader'>Mobile phone number</span>
                            <span className='bookingInfo-info'>{(driver?.phone || carDetail?.phone) ?? '—'}</span>
                        </div>
                    </div>
                </div>
                <button className='bookingconfirm-back' onClick={() => navigate('/my-booking')}>Back to first page</button>
            </div>
            <div className="container-right" data-aos="fade-left">
                <div className="Total-card">
                    <div className='Total-card-top'>
                        <h3 className='Total-card-header'>Total</h3>
                        <div className='Total-card-flexEnd'>
                            <h4 className='Total-card-price'>THB {totalPrice}</h4>
                            <div>
                                <span className='Total-card-info'>Prepay online</span>
                                <span className='Total-card-info add-padding'>THB {totalPrice}</span>
                            </div>
                        </div>
                    </div>
                    <div className='Total-card-down'>
                        <h5 className='Total-card-subHeader'>Car rental fee</h5>
                        <div className='Total-card-flexEnd'>
                            <p className='total-card-titlePrice'>THB {perDay * days}</p>
                            <p className='total-card-title'>Approx. THB {perDay}&times;{days} days</p>
                        </div>
                    </div>
                </div>

            </div>
           
        </div>
    )
}

export default BookingInfo