import React, { useEffect, useState } from 'react';
import '../style/UserBooking.css'; // Separate CSS

const UserBookings = ({ token, userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || !userId) return;

    fetch(`http://localhost:8000/api/user/${userId}/bookings/`, {
      headers: { Authorization: `Token ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch bookings');
        return res.json();
      })
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [token, userId]);

  if (loading) return <p className="loading-text">Loading bookings...</p>;
  if (error) return <p className="error-text">Error: {error}</p>;

  return (
    <div className="bookings-container">
      <h2 className="bookings-title">Your Bookings</h2>
      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings found.</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking.id}>
              <p className="booking-item"><strong>Bus:</strong> {booking.bus ? `${booking.bus.bus_name} (${booking.bus.number})` : 'N/A'}</p>
              <p className="booking-item"><strong>Origin:</strong> {booking.origin || 'N/A'}</p>
              <p className="booking-item"><strong>Destination:</strong> {booking.destination || 'N/A'}</p>
              <p className="booking-item"><strong>Price:</strong> {booking.price || 'N/A'}</p>
              <p className="booking-item"><strong>Seat Number:</strong> {booking.seat ? booking.seat.seat_number : 'N/A'}</p>
              <p className="booking-item"><strong>Booked At:</strong> {new Date(booking.booking_time).toLocaleString()}</p>
              <button className="booking-button" onClick={() => console.log(`Proceeding to payment for booking ${booking.id}`)}>
                Proceed to Payment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBookings;
