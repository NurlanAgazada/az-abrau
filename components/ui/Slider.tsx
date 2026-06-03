"use client";
import { Navigation, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Image from "next/image";

export default function ProductSlider() {
  const images: string[] = [
    "/product1.png",
    "/product2.png",
    "/product3.png",
    "/product4.png",
    "/product5.png",
    "/product1.png",
    "/product2.png",
    "/product3.png",
    "/product4.png",
    "/product5.png",
  ];

  return (
    <Swiper
      modules={[Navigation, A11y]}
      spaceBetween={50}
      slidesPerView={5}
      centeredSlides={true} 
      initialSlide={2}
      navigation
      loop
      className="flex w-[95%] items-center pl-30! mx-auto justify-center py-30!" 
    >
      {images.map((item, index) => (
        <SwiperSlide key={index} className="flex justify-center items-center">
          {({ isActive }) => (
            <Image
              src={item}
              width={75}
              height={95}
              alt={`Product ${index + 1}`}
              className={`transition-transform relative z-10 duration-500 ease-in-out cursor-pointer ${
                isActive ? "scale-150 z-10" : "scale-100 opacity-70"
              }`}
            />
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}