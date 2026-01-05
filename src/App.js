import { useState } from 'react';
import './App.css';

const RIDE_TYPES = [
  { id: 'economy', name: 'Economy', icon: '🚗', price: 120, eta: '3 min', description: 'Affordable rides' },
  { id: 'premium', name: 'Premium', icon: '🚙', price: 180, eta: '5 min', description: 'Comfortable sedans' },
  { id: 'luxury', name: 'Luxury', icon: '🚘', price: 280, eta: '7 min', description: 'Premium experience' },
];

const RIDE_HISTORY = [
  { id: 1, date: 'Jan 4, 2026', from: 'Connaught Place', to: 'Cyber City', price: 180, status: 'Completed' },
  { id: 2, date: 'Jan 3, 2026', from: 'IGI Airport', to: 'Nehru Place', price: 450, status: 'Completed' },
  { id: 3, date: 'Jan 1, 2026', from: 'Home', to: 'Office', price: 120, status: 'Completed' },
];

function App() {
  const [view, setView] = useState('booking');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState('economy');
  const [rideId, setRideId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  const handleBookRide = () => {
    if (pickup && destination) {
      const id = 'RIDE' + Math.random().toString(36).substr(2, 6).toUpperCase();
      setRideId(id);
      setView('confirmation');
      
      setTimeout(() => {
        setView('tracking');
      }, 3000);
    }
  };

  const selectedRideData = RIDE_TYPES.find(r => r.id === selectedRide);

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-left">
          <div className="logo" onClick={() => setView('booking')}>CabBooking</div>
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className={`dropdown-menu ${menuOpen ? 'open' : ''}`}>
            <button onClick={() => { setView('booking'); setMenuOpen(false); }}>Book Ride</button>
            <button onClick={() => { setView('history'); setMenuOpen(false); }}>Ride History</button>
            <button onClick={() => { setView('tracking'); setMenuOpen(false); }}>Track Ride</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container">
        {view === 'booking' && (
          <div className="booking-screen">
            <div className="hero-section">
              <h1 className="hero-title">Your Ride, Your Way</h1>
              <p className="hero-subtitle">Book a cab in seconds</p>
            </div>

            <div className="booking-form">
              <h2>Book Your Ride</h2>
              
              <div className="location-group">
                <div className="location-input-wrapper">
                  <div className="location-dot"></div>
                  <input
                    type="text"
                    className="location-input"
                    placeholder="Pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                  />
                </div>
                
                <div className="location-input-wrapper">
                  <div className="location-dot destination"></div>
                  <input
                    type="text"
                    className="location-input"
                    placeholder="Destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
              </div>

              <div className="ride-types">
                <h3>Select Ride Type</h3>
                <div className="ride-grid">
                  {RIDE_TYPES.map(ride => (
                    <div
                      key={ride.id}
                      className={`ride-card ${selectedRide === ride.id ? 'selected' : ''}`}
                      onClick={() => setSelectedRide(ride.id)}
                    >
                      <div className="ride-icon">{ride.icon}</div>
                      <div className="ride-name">{ride.name}</div>
                      <div className="ride-price">₹{ride.price}</div>
                      <div className="ride-description">{ride.description}</div>
                      <div className="ride-eta">{ride.eta} away</div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="book-btn"
                onClick={handleBookRide}
                disabled={!pickup || !destination}
              >
                Book {selectedRideData?.name} - ₹{selectedRideData?.price}
              </button>
            </div>
          </div>
        )}

        {view === 'confirmation' && (
          <div className="confirmation-screen">
            <div className="confirmation-icon">✓</div>
            <h2 className="confirmation-title">Ride Confirmed!</h2>
            <p className="confirmation-subtitle">Your driver is on the way</p>

            <div className="ride-details">
              <div className="detail-row">
                <span className="detail-label">Ride ID</span>
                <span className="detail-value">{rideId}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Pickup</span>
                <span className="detail-value">{pickup}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Destination</span>
                <span className="detail-value">{destination}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Ride Type</span>
                <span className="detail-value">{selectedRideData?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estimated Fare</span>
                <span className="detail-value">₹{selectedRideData?.price}</span>
              </div>
            </div>

            <p className="redirect-text">Redirecting to live tracking...</p>
          </div>
        )}

        {view === 'tracking' && (
          <div className="tracking-screen">
            <h2>Track Your Ride</h2>

            <div className="map-placeholder">
              <div className="map-route">
                <div className="map-marker">📍</div>
                <div className="map-marker car">🚗</div>
                <div className="map-marker">🏁</div>
              </div>
            </div>

            <div className="driver-info">
              <div className="driver-avatar">JD</div>
              <div className="driver-details">
                <div className="driver-name">John Doe</div>
                <div className="driver-rating">⭐ 4.9 • {selectedRideData?.name}</div>
                <div className="driver-license">License: DL-1234</div>
              </div>
              <button className="call-btn">📞</button>
            </div>

            <div className="status-timeline">
              <div className="status-item completed">
                <div className="status-dot"></div>
                <div className="status-text">
                  <div className="status-title">Ride Confirmed</div>
                  <div className="status-time">{currentTime}</div>
                </div>
              </div>
              
              <div className="status-item completed">
                <div className="status-dot"></div>
                <div className="status-text">
                  <div className="status-title">Driver Assigned</div>
                  <div className="status-time">{currentTime}</div>
                </div>
              </div>
              
              <div className="status-item active">
                <div className="status-dot"></div>
                <div className="status-text">
                  <div className="status-title">Driver Arriving</div>
                  <div className="status-time">ETA: {selectedRideData?.eta}</div>
                </div>
              </div>
              
              <div className="status-item">
                <div className="status-dot"></div>
                <div className="status-text">
                  <div className="status-title">Ride Started</div>
                  <div className="status-time">Pending</div>
                </div>
              </div>
              
              <div className="status-item">
                <div className="status-dot"></div>
                <div className="status-text">
                  <div className="status-title">Arrived at Destination</div>
                  <div className="status-time">Pending</div>
                </div>
              </div>
            </div>

            <button
              className="cancel-btn"
              onClick={() => {
                if (window.confirm('Are you sure you want to cancel this ride?')) {
                  setView('booking');
                  setPickup('');
                  setDestination('');
                }
              }}
            >
              Cancel Ride
            </button>
          </div>
        )}

        {view === 'history' && (
          <div className="history-screen">
            <h2>Ride History</h2>

            <div className="history-list">
              {RIDE_HISTORY.map(ride => (
                <div key={ride.id} className="history-card">
                  <div className="history-header">
                    <div className="history-date">{ride.date}</div>
                    <div className="history-status">{ride.status}</div>
                  </div>
                  <div className="history-route">
                    {ride.from} → {ride.to}
                  </div>
                  <div className="history-footer">
                    <div className="history-price">₹{ride.price}</div>
                    <button
                      className="book-again-btn"
                      onClick={() => {
                        setPickup(ride.from);
                        setDestination(ride.to);
                        setView('booking');
                      }}
                    >
                      Book Again
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
