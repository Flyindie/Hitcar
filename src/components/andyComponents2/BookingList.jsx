import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';
import BookingDetails from './BookingDetails';
import BookingNavbar from './BookingNavbar';

function BookingList() {
    const [bookings, setBookings] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [airportInfoList, setAirportInfoList] = useState([]);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await axios.get('http://localhost:3000/auth/booking/user/get', { withCredentials: true });
            const airports = await axios.get('http://localhost:3000/api/airports', { withCredentials: true });
            const airportData = airports.data;
            const booking = await response.data.bookings;
            
          
            const a = booking.map(b => b.airport_id)
            const airportInfoList = booking.map(b => airportData.find(air => air.airport_id === b.airport_id));

            setAirportInfoList(airportInfoList)
            setBookings(response.data?.bookings || []);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            setLoading(false);
        }
    };

    const navigate = useNavigate();

    const handlePayNow = async (bookingId, totalPrice) => {
        console.log("total => ",bookingId)
        try {
            // Navigate to payment page with booking ID and total price
            navigate('/payments', {
                state: {
                    bookingIdLocate: bookingId,
                    price: totalPrice,
                    isFormBooking:true
                }
            });
        } catch (error) {
            console.error('Error navigating to payment:', error);
        }
    };

    const handleCancel = async (bookingId) => {
        try {
            // Update booking status to canceled using the exact format required
            await axios.put(`http://localhost:3000/auth/booking/edit`, {
                booking_id: bookingId,
                booking_status: "canceled"
            }, { withCredentials: true });
            
            // Refresh the bookings list
            fetchBookings();
        } catch (error) {
            console.error('Error canceling booking:', error);
            alert('Failed to cancel booking');
        }
    };

    const filterBookings = () => {
        return bookings.filter(booking => {
            // Apply status filter: map UI filter keys to API status strings
            if (filter !== 'all') {
                const map = {
                    awaiting: 'awaiting payment',
                    completed: 'completed',
                    canceled: 'canceled'
                }
                const expected = map[filter] || filter
                if ((booking.booking_status || '').toLowerCase() !== expected) return false
            }

            // Apply search filter if there's a search query
            if (searchQuery) {
                const searchLower = searchQuery.toLowerCase();  
                const idStr = (booking.booking_id || '').toString().toLowerCase();
                const pick = (booking.pickup_location || '').toLowerCase();
                const drop = (booking.dropoff_location || '').toLowerCase();
                return idStr.includes(searchLower) || pick.includes(searchLower) || drop.includes(searchLower)
            }

            return true;
        });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    const filteredBookings = filterBookings();


    return (
        <div>
            <BookingNavbar 
                onFilterChange={setFilter}
                onSearch={setSearchQuery}
                activeFilter={filter}
            />
            {filteredBookings.length > 0 ? (
                filteredBookings.map((booking,i) => (
                    <BookingDetails
                        key={booking.booking_id}
                        airport={airportInfoList[i]}
                        booking={booking}
                        onPayNow={() => handlePayNow(booking.booking_id,booking.total_price)}
                        onCancel={() => handleCancel(booking.booking_id)}
                    />
                ))
            ) : (
                <div className='Search-Booking-container'>
                    <p className='Search-Bookings-title'>No bookings found</p>
                    <button className='Search-Bookings-btn' onClick={() => navigate('/')}>
                        Search Bookings
                    </button>
                </div>
            )}
        </div>
    );
}

export default BookingList;