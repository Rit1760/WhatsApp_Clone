
"use client";

import "../Styles/Home.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Home() {

    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      router.push("/Dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <>
      <div className="main1_Home">
        <div className="row1_Home">

          <div className="col1_Home">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
          >
              <SwiperSlide>
                <video
                  src="/Videos/Vid1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="videoSlide"
                />
              </SwiperSlide>

              <SwiperSlide>
                <video
                  src="/Videos/vid2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="videoSlide"
                />
              </SwiperSlide>

              <SwiperSlide>
                <video
                  src="/Videos/vid3.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="videoSlide"
                />
              </SwiperSlide>
            </Swiper>
          </div>
          <div className="col2_Home">
            <div className="loginCard">
              <h2>Welcome Ritik</h2>
              <form onSubmit={handleSignin}>
                <label>Email</label>
                <input type="text" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />
                <label>Password</label>
                <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>
                <a href="/SignUp">Sign Up</a>
              </form>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}