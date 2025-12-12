"use client";

import "../../Styles/SignUp.css"

export default function SignUp() {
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
              <form>
                <label>Name</label>
                <input type="text" placeholder="Your Name" />
                <label>Email</label>
                <input type="email" placeholder="Email Address" />
                <label>Password</label>
                <input type="password" placeholder="Password" />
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