import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaRegCreditCard } from "react-icons/fa";
import { TbCreditCardPay } from "react-icons/tb";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = location.state?.plan || {
    name: "Premium",
    price: "₦5,500",
  };

  const [method, setMethod] = useState("card");

  // ✅ FORM STATES
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCVV] = useState("");
  const [error, setError] = useState("");

  // ✅ VALIDATE EXPIRY DATE
  const expiryIsValid = (exp) => {
    if (!/^\d{2}\/\d{2}$/.test(exp)) return false;
    const [mm, yy] = exp.split("/").map((v) => Number(v));
    if (mm < 1 || mm > 12) return false;

    const now = new Date();
    const currentYY = Number(now.getFullYear().toString().slice(-2));
    const currentMM = now.getMonth() + 1;

    if (yy < currentYY) return false;
    if (yy === currentYY && mm < currentMM) return false;
    return true;
  };

  // ✅ VALIDATE FORM
  const validateForm = () => {
    if (cardNumber.replace(/\s/g, "").length !== 16)
      return "Please enter a valid 16-digit card number";

    if (cardName.trim().length < 3)
      return "Please enter the name on card";

    if (!expiryIsValid(expiry))
      return "Card is expired or format is wrong (MM/YY)";

    if (!/^\d{3,4}$/.test(cvv))
      return "CVV must be 3-4 digits";

    return null;
  };

  const handleSubmit = () => {
    const message = validateForm();
    if (message) {
      setError(message);
      return;
    }

    setError("");

    // ✅ SUCCESS → Go to receipt
    navigate("/receipt", {
      state: {
        plan: selectedPlan,
        method: "Card",
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-3">
      <div className="w-full max-w-lg bg-white p-8 rounded-md shadow-xl">
        <h1 className="text-red-600 font-extrabold text-4xl italic text-center">
          Sabbat Movies
        </h1>

        <h2 className="text-2xl font-semibold text-center mt-6">
          Set up your payment
        </h2>

        <p className="text-center text-gray-600 mt-2">
          Your membership starts as soon as you set up payment.
        </p>

        <div className="bg-gray-100 border p-4 mt-6 rounded">
          <h3 className="font-semibold text-lg">
            Plan: {selectedPlan.name}
          </h3>
          <p className="text-gray-600">{selectedPlan.price} / month</p>
        </div>

        {/* ✅ PAYMENT METHOD SECTION */}
        <div className="mt-8 flex gap-3">
          <button
            className={`flex-1 py-2 border rounded-md font-medium transition ${
              method === "card"
                ? "border-red-600 text-red-600"
                : "border-gray-300"
            }`}
            onClick={() => setMethod("card")}
          >
            Credit / Debit Card
          </button>
        </div>

        {/* ✅ CARD FORM */}
        {method === "card" && (
          <div className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Card Number
              </label>
              <div className="flex items-center border border-gray-300 rounded p-3 mt-1">
                <FaRegCreditCard className="text-gray-500 text-xl mr-3" />
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full outline-none"
                  maxLength={19}
                  value={cardNumber}
                  onInput={(e) => {
                    let value = e.target.value.replace(/\D/g, "");
                    value = value.substring(0, 16);
                    value = value.replace(/(.{4})/g, "$1 ").trim();
                    setCardNumber(value);
                  }}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Name on Card
              </label>
              <input
                type="text"
                placeholder="JOSHUA AYO"
                className="w-full border border-gray-300 rounded p-3 mt-1 outline-none"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full border border-gray-300 rounded p-3 mt-1 outline-none"
                  value={expiry}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, "");
                    if (value.length >= 3) {
                      value = value.slice(0, 4);
                      value = value.slice(0, 2) + "/" + value.slice(2);
                    }
                    setExpiry(value);
                  }}
                />
              </div>

              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700">
                  CVV
                </label>
                <input
                  type="password"
                  placeholder="123"
                  maxLength={4}
                  className="w-full border border-gray-300 rounded p-3 mt-1 outline-none"
                  value={cvv}
                  onChange={(e) => setCVV(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            {/* ✅ BLOCK NAV UNTIL VALID */}
            <button
              onClick={handleSubmit}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-md font-semibold flex items-center justify-center gap-2 transition"
            >
              <TbCreditCardPay className="text-xl" />
              Start Membership
            </button>
          </div>
        )}

        <div className="text-center text-xs text-gray-500 mt-6">
          <p>Secure transaction encrypted by SSL</p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
