import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import html2canvas from "html2canvas";

const ReceiptPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    plan = { name: "Premium", price: "₦5,500" },
    method = "Card",
  } = location.state || {};

  const date = new Date().toLocaleString();

  // ✅ DOWNLOAD RECEIPT AS IMAGE
  const handleDownload = () => {
    const receipt = document.getElementById("receipt-content");

    if (!receipt) return;

    html2canvas(receipt, { scale: 2 }).then((canvas) => {
      const link = document.createElement("a");
      link.download = "sabbat-movies-receipt.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div
        id="receipt-content"
        className="bg-white max-w-lg w-full shadow-xl rounded-xl p-8"
      >
        {/* ✅ Success Icon */}
        <div className="flex justify-center">
          <CheckCircle className="text-green-600" size={65} />
        </div>

        {/* ✅ Header */}
        <h1 className="text-3xl md:text-4xl text-center font-extrabold italic text-red-600 mt-3">
          Sabbat Movies
        </h1>

        <p className="text-center text-gray-600 mt-2">Payment Successful!</p>

        {/* ✅ Receipt Info */}
        <div className="mt-8 bg-gray-50 border rounded-lg p-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Plan</span>
            <span className="font-semibold">{plan.name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Amount</span>
            <span className="font-semibold">{plan.price}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Payment Method</span>
            <span className="font-semibold">{method}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Date</span>
            <span className="font-semibold">{date}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Email</span>
            <span className="font-semibold">example@mail.com</span>
          </div>
        </div>

        {/* ✅ Buttons */}
        <div className="mt-8 flex flex-col gap-4">
          <button
            onClick={handleDownload}
            className="w-full bg-red-600 text-white font-semibold p-3 rounded hover:bg-red-700 transition text-sm sm:text-base"
          >
            Download Receipt
          </button>

          <button
            onClick={() => navigate("/movies")}
            className="w-full border border-gray-400 p-3 rounded hover:bg-gray-200 transition"
          >
            Start Watching
          </button>
        </div>

        {/* ✅ Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Sabbat Movies
        </p>
      </div>
    </div>
  );
};

export default ReceiptPage;
