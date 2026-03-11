import React, { useEffect, useState } from 'react';


const PriceDetails = (props) => {
  const [isChecked, setIsChecked] = useState(false);
  const { price, datePickUp, dateDropOff } = props

  const carRentalFee = 335.81;
  const pricePerDay = 111.94;
  const days = 3;
  const prepayOnline = 43.80;
  const payAtPickup = 292.01;
  const localCurrency = 9.00;


  const calculateDaysFromShortDate = (dateLeft, dateRight) => {
    // แปลง "Mon, Oct 27" เป็น "October 27, 2025"
    const currentYear = new Date().getFullYear();
    const start = new Date(`${dateLeft}, ${currentYear}`);
    const end = new Date(`${dateRight}, ${currentYear}`);

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  };


  return (
    <div className="price-details-container">
      <div className="price-card">
        <h1 className="main-title">Price details</h1>

        <div className="rental-info">
          <span className="label">Car rental fee</span>
          <div className="price-section">
            <span className="main-price">THB { (parseFloat(price) * calculateDaysFromShortDate(datePickUp,dateDropOff)).toFixed(2)}</span>
            <span className="sub-price">Approx. THB {parseFloat(price)}×{calculateDaysFromShortDate(datePickUp,dateDropOff)} days</span>
          </div>
        </div>

        <div className="divider"></div>

        <div className="total-section">
          <span className="total-label">Total</span>
          <div className="total-price-section">
            <span className="total-price">THB {(parseFloat(price) * calculateDaysFromShortDate(datePickUp,dateDropOff)).toFixed(2)}</span>
           
          </div>
        </div>

        <div className="terms-container">
          <p className="terms-text">
            By proceeding, I acknowledge that I have read and agree to HitCar.com's{' '}
            <a href="#" className="terms-link">Terms and Conditions</a> and{' '}
            <a href="#" className="terms-link">Privacy Statement</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

// CSS Styles
const styles = `
.price-details-container {
  display: flex;
  justify-content: center;
  align-items: center;
    margin-top: 20px;
 
}

.price-card {
  background: white;

  border-radius: 24px;
  padding: 40px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.main-title {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 32px 0;
}

.rental-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.label {
  font-size: 18px;
  font-weight: 500;
  color: #1a1a1a;
}

.price-section {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.main-price {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 4px;
}

.sub-price {
  font-size: 14px;
  color: #9CA3AF;
  font-weight: 400;
}

.divider {
  border-top: 2px dashed #E5E7EB;
  margin: 24px 0;
}

.total-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.total-label {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
}

.total-price-section {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.total-price {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.payment-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.payment-details p {
  margin: 0;
  font-size: 14px;
  color: #6B7280;
  font-weight: 400;
}

.local-currency {
  color: #9CA3AF;
  font-size: 13px;
}

.book-button {
  width: 100%;
  background: linear-gradient(135deg, #B8860B 0%, #DAA520 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 18px;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 24px;
}

.book-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(184, 134, 11, 0.3);
}

.book-button:active {
  transform: translateY(0);
}

.terms-container {
  text-align: center;
}

.terms-text {
  font-size: 14px;
  color: #6B7280;
  line-height: 1.6;
  margin: 0;
}

.terms-link {
  color: #B8860B;
  text-decoration: underline;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s;
}

.terms-link:hover {
  color: #DAA520;
}

@media (max-width: 640px) {
  .price-card {
    padding: 24px;
  }

  .main-title {
    font-size: 28px;
    margin-bottom: 24px;
  }

  .total-label,
  .total-price {
    font-size: 24px;
  }

  .book-button {
    font-size: 18px;
    padding: 16px;
  }
}
`;

// Inject styles
const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

export default PriceDetails;