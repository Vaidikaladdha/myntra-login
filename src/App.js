import './App.css';

import React, { useState } from "react";
import "./index.css";

function App() {
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContinue = () => {
    if (phone.length === 10) {
      setIsSubmitted(true);
    } else {
      alert("Please enter a valid 10-digit phone number");
    }
  };

  return (
    <div className="App">
      <img
        src="https://constant.myntassets.com/web/assets/img/MyntraWebLogo.png"
        alt="Myntra Logo"
        className="logo"
      />

      {!isSubmitted ? (
        <>
          <h2>Login to Myntra</h2>
          <input
            type="text"
            placeholder="Enter your mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button onClick={handleContinue}>Continue</button>
          <p>By continuing, you agree to Myntra’s Terms & Conditions</p>
        </>
      ) : (
        <div className="success">
          <h2>Welcome!</h2>
          <p>OTP sent to: <strong>{phone}</strong></p>
        </div>
      )}

      <hr />

      <div>
        <a
          href="https://www.myntra.com/shop/men"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shop for Men
        </a>
        <br />
        <a
          href="https://www.myntra.com/shop/women"
          target="_blank"
          rel="noopener noreferrer"
        >
          Shop for Women
        </a>
      </div>
    </div>
  );
}

export default App;