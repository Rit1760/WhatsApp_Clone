
"use client";

import "../Styles/Home.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
export default function Home() {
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
              <form>
                <label>Email</label>
                <input type="text" placeholder="Enter your email" />
                <label>Password</label>
                <input type="password" placeholder="Enter your password" />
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