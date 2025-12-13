// "use client";

// import "../../Styles/SignUp.css"

// export default function SignUp() {
//   return (
//     <>
//       <div className="main1_SignUp">
//         <video
//           src="/Videos/signVid.mp4"
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="bgVideo"
//         />
//         <div className="overlay"></div>
//         <div className="container1_SignUp">
//           <div className="col1_SignUp">
//             <div className="signupCard">
//               <h2>Create Account</h2>
//               <form>
//                 <label>Name</label>
//                 <input type="text" placeholder="Your Name" />
//                 <label>Email</label>
//                 <input type="email" placeholder="Email Address" />
//                 <label>Password</label>
//                 <input type="password" placeholder="Password" />
//                 <button type="submit">Sign Up</button>
//                 <p className="signinLink">
//                   Already have an account?  
//                   <a href="/"> Sign In</a>
//                 </p>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



"use client";

import "../../Styles/SignUp.css"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = (e) => {
    e.preventDefault();

    const user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful");
    router.push("/");
  };

  return (
    <>
      <div className="main1_SignUp">
        <video
          src="/Videos/signVid.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="bgVideo"
        />
        <div className="overlay"></div>
        <div className="container1_SignUp">
          <div className="col1_SignUp">
            <div className="signupCard">
              <h2>Create Account</h2>
              <form  onSubmit={handleSignup}>
                <label>Name</label>
                <input type="text" placeholder="Your Name" onChange={(e) => setName(e.target.value)} required />
                <label>Email</label>
                <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} required />
                <label>Password</label>
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Sign Up</button>
                <p className="signinLink">
                  Already have an account?  
                  <a href="/"> Sign In</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}