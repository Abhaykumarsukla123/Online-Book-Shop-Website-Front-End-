// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { getAuth,signInWithEmailAndPassword } from 'firebase/auth';
// import { app } from './Firebase';
// import { useNavigate } from 'react-router-dom';

// const auth = getAuth(app);


// export default function Login() {
//   const navigation=useNavigate();

//   const [email,setemail]=useState("");
//   const [password,setpassword]=useState("");

//   const Set=()=>{
//     signInWithEmailAndPassword(auth, email, password)
//     .then((userCredential) => {
      
//       const user = userCredential.user;
//       console.log(user+"SUCCESS")
//       navigation("/Home")
      
//       alert("Thank You ,You are Login")
      
//     })
//     .catch((error) => {
//       console.log(error)
//       alert("Wrong Gmail or Password")
//     });
  
//   }
 
//   return (
//     <>
    
//       <section className="bg-blue-300 dark:bg-gray-900 mx-4 my-4">
//   <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
//       <a href="#" className="flex items-center text-center mb-8 text-3xl uppercase underline decoration-black font-semibold text-red-900 dark:text-white">
//           {/* <img className="w-8 h-8 mr-2" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg" alt="logo"/> */}
//           Welcome At my Sign In Page 
//       </a>
//       <div className="w-full bg-white rounded-md shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
//           <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
//               <h1 className=" text-center text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
//                   Sign in to your account
//               </h1>
//               <form className="space-y-4 md:space-y-6" action="#">    
//                   <div>
//                       <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
//                       <input type="email" name="email" id="email" value={email} onChange={(e)=>setemail(e.target.value)} className="bg-gray-50 border border-gray-900 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Write Email" required=""/>
//                   </div>
//                   <div>
//                       <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" >Password</label>
//                       <input type="password" name="password" id="password" value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="••••••••" className="bg-gray-50 border border-gray-900 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required=""/>
//                   </div>
//                   <div className="flex items-center justify-between">
//                       <div className="flex items-start">
//                           <div className="flex items-center h-5">
//                             <input id="remember" aria-describedby="remember" type="checkbox" className="w-4 h-4 border border-gray-600 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800" required="" />
//                           </div>
//                           <div className="ml-3 text-sm">
//                             <label className="text-gray-500 dark:text-gray-500">Remember me</label>
//                           </div>
//                       </div>
//                       <Link to="/Reset" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500">Forgot password?</Link>
//                   </div>
//                   <button
//       type="submit" onClick={Set}
//       className="rounded-md border border-black px-3 py-2 text-sm font-semibold text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
//     >
//       Submit
//     </button>
                
//                   <p className="text-sm font-light text-gray-500 dark:text-gray-400 border-black-400 m--5">
//                       Don’t have an account yet?
//                        <Link to="/Signup" className="font-medium text-primary-600 hover:underline dark:text-primary-500">Create Account</Link>
//                   </p>
                
//               </form>
//           </div>
//       </div>
//   </div>
// </section>
//     </>
//   )
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "./Firebase";

const auth = getAuth(app);

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log("SUCCESS:", userCredential.user);
        alert("✅ Welcome! You are logged in");
        navigate("/Home");
      })
      .catch((error) => {
        console.error(error);
        setErrorMsg("❌ Wrong email or password. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 dark:from-gray-800 dark:via-gray-900 dark:to-black transition-all duration-500">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-6">
          Welcome Back 👋
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
          Please sign in to continue
        </p>

        {/* Error */}
        {errorMsg && (
          <p className="text-red-500 text-sm text-center mb-4">{errorMsg}</p>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleLogin}>
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <input
                type="checkbox"
                className="mr-2 rounded border-gray-300 focus:ring-blue-500"
              />
              Remember me
            </label>
            <Link
              to="/Reset"
              className="text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md transition disabled:bg-gray-400"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
          Don’t have an account yet?{" "}
          <Link
            to="/Signup"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}
