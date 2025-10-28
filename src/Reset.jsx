// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Reset() {
//   return (
//     <>
    
  
// <div className="flex bg-white">
		
// 		<div className="container items-center mx-auto">
// 			<div className="flex items-center px-6 my-12">

// 				<div className="w-full xl:w-3/4 items-center lg:w-11/12 flex">
					
// 					<div
// 						className="w-full h-auto bg-white-400 hidden lg:block lg:w-1/2 bg-cover rounded-l-lg"
						
// 					></div>
					
// 					<div className="w-full lg:w-1/2 bg-white p-5 rounded-lg lg:rounded-l-none">
// 						<div className="px-8 mb-4 text-center">
// 							<h3 className="pt-4 mb-2 text-2xl">Forgot Your Password?</h3>
// 							<p className="mb-4 text-sm text-gray-700">
// 								We get it, stuff happens. Just enter your email address below and well send you a
// 								link to reset your password!
// 							</p>
// 						</div>
// 						<form className="px-8 pt-6 pb-8 mb-4 bg-white rounded">
// 							<div className="mb-4">
// 								<label className="block mb-2 text-sm font-bold text-gray-700" >
// 									Email
// 								</label>
// 								<input
// 									className="w-full px-3 py-2 text-sm leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
// 									id="email"
// 									type="email"
// 									placeholder="Enter Email Address..."
// 								/>
// 							</div>
// 							<div className="mb-6 text-center">
// 								<Link to="/Otp">
// 								<button
// 									className="w-full px-4 py-2 font-bold text-white bg-red-500 rounded-full hover:bg-red-700 focus:outline-none focus:shadow-outline"
// 									type="button"
// 								>
// 									Reset Password
// 								</button>
// 								</Link>
// 							</div>
// 							<hr className="mb-6 border-t" />
// 							<div className="text-center">
// 								<Link to="/Signup" 
// 									className="inline-block text-sm text-blue-500 align-baseline hover:text-blue-800"
// 									href="#"
// 								>
// 									Create an Account!
// 								</Link>
// 							</div>
// 							<div className="text-center">
// 								<Link to="/Login"
// 									className="inline-block text-sm text-blue-500 align-baseline hover:text-blue-800"
// 									href="#"
// 								>
// 									Already have an account? Login!
// 								</Link>
// 							</div>
// 						</form>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	</div>
//     </>
//   )
// }


import { useState } from "react";
import { Link } from "react-router-dom";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { app } from "./Firebase";

const auth = getAuth(app);

export default function Reset() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = (e) => {
    e.preventDefault();
    setMessage("");
    setErrorMsg("");
    setLoading(true);

    sendPasswordResetEmail(auth, email)
      .then(() => {
        setMessage("✅ Reset link sent! Check your email inbox.");
      })
      .catch((error) => {
        console.error(error);
        setErrorMsg("❌ Failed to send reset email. Please check your email.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-200 to-red-300 dark:from-gray-800 dark:via-gray-900 dark:to-black transition-all duration-500">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-4">
          Forgot Your Password?
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
          No worries! Enter your email and we’ll send you a reset link.
        </p>

        {/* Success / Error */}
        {message && <p className="text-green-600 text-sm text-center mb-4">{message}</p>}
        {errorMsg && <p className="text-red-500 text-sm text-center mb-4">{errorMsg}</p>}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleReset}>
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email..."
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-pink-500 focus:outline-none"
              required
            />
          </div>

          {/* Reset Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-md transition disabled:bg-gray-400"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-6 space-y-3 text-center">
          <Link
            to="/Signup"
            className="block text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            Create an Account
          </Link>
          <Link
            to="/Login"
            className="block text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            Already have an account? Login
          </Link>
        </div>
      </div>
    </section>
  );
}
