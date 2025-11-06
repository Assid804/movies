import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const plans = [
  { 
    id: "basic", 
    name: "Basic", 
    price: "$50", 
    quality: "Good", 
    resolution: "480p" 
  },
  { 
    id: "standard", 
    name: "Standard", 
    price: "$100", 
    quality: "Better", 
    resolution: "1080p (HD)" 
  },
  { 
    id: "premium", 
    name: "Premium", 
    price: "$200", 
    quality: "Best", 
    resolution: "4K + HDR (UHD)" 
  },
];

const SelectPlan = () => {
  const [selectedPlan, setSelectedPlan] = useState("standard");
  const navigate = useNavigate();

  const goToPayment = () => {
    navigate("/payment", {
      state: {
        plan: plans.find((p) => p.id === selectedPlan),
      },
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-10 px-4">
      
      {/* Logo */}
      <h1 className="text-red-600 font-extrabold italic text-4xl">
        Sabbat Movies
      </h1>

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold mt-6 text-center">
        Choose the plan that’s right for you
      </h2>

      <p className="text-gray-600 mt-2 text-center">
        Watch all you want. Cancel anytime.
      </p>

      {/* Plan Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1000px]">
        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`cursor-pointer relative rounded-lg p-6 flex flex-col items-center shadow-md transition border
              ${
                selectedPlan === plan.id
                  ? "border-red-600 bg-red-50"
                  : "border-gray-300 hover:border-red-400"
              }`}
          >
            {/* Tag */}
            {plan.id === "premium" && (
              <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                Best Value
              </span>
            )}

            <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">{plan.price}/mo</p>

            {/* Details */}
            <div className="text-sm text-gray-700 flex flex-col gap-1">
              <p>✔ Video quality: <span className="font-medium">{plan.quality}</span></p>
              <p>✔ Resolution: <span className="font-medium">{plan.resolution}</span></p>
              <p>✔ Watch on any device</p>
              <p>✔ Cancel anytime</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={goToPayment}
        className="mt-10 bg-red-600 text-white font-semibold px-10 py-3 rounded-md text-lg hover:bg-red-700 transition"
      >
        Next
      </button>
    </div>
  );
};

export default SelectPlan;
