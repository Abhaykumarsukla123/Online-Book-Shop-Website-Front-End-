// // src/App.jsx
// import React from "react";

// export default function Pay() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
//         {/* Title */}
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//           💳 Secure Payment
//         </h2>

//         {/* Payment Form */}
//         <form className="space-y-4">
//           {/* Name */}
//           <div>
//             <label className="block text-gray-600 text-sm mb-1">Full Name</label>
//             <input
//               type="text"
//               placeholder="Enter your name"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-gray-600 text-sm mb-1">Email</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//             />
//           </div>

//           {/* Card Number */}
//           <div>
//             <label className="block text-gray-600 text-sm mb-1">
//               Card Number
//             </label>
//             <input
//               type="text"
//               placeholder="1234 5678 9012 3456"
//               maxLength="16"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//             />
//           </div>

//           {/* Expiry + CVV */}
//           <div className="flex gap-4">
//             <div className="w-1/2">
//               <label className="block text-gray-600 text-sm mb-1">Expiry</label>
//               <input
//                 type="text"
//                 placeholder="MM/YY"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//               />
//             </div>
//             <div className="w-1/2">
//               <label className="block text-gray-600 text-sm mb-1">CVV</label>
//               <input
//                 type="password"
//                 placeholder="***"
//                 maxLength="3"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//               />
//             </div>
//           </div>

//           {/* Amount */}
//           <div>
//             <label className="block text-gray-600 text-sm mb-1">Amount</label>
//             <input
//               type="number"
//               placeholder="Enter amount"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
//             />
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
//           >
//             Pay Now
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


// src/Pay.jsx
import React, { useState } from "react";

export default function Pay() {
  const [success, setSuccess] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault(); // page reload hone se roke
    setSuccess(true);   // success message dikhao
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          💳 Secure Payment
        </h2>

        {/* Agar payment successful hai to success message dikhao */}
        {success ? (
          <div className="text-center">
            <h3 className="text-green-600 text-xl font-bold mb-4">
              ✅ Payment Successful!
            </h3>
            <p className="text-gray-700">Thank you for your purchase 🎉</p>
          </div>
        ) : (
          // Payment Form
          <form className="space-y-4" onSubmit={handlePayment}>
            {/* Name */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Card Number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                maxLength="16"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            </div>

            {/* Expiry + CVV */}
            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-gray-600 text-sm mb-1">
                  Expiry
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  required
                />
              </div>
              <div className="w-1/2">
                <label className="block text-gray-600 text-sm mb-1">CVV</label>
                <input
                  type="password"
                  placeholder="***"
                  maxLength="3"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-gray-600 text-sm mb-1">Amount</label>
              <input
                type="number"
                placeholder="Enter amount"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Pay Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

