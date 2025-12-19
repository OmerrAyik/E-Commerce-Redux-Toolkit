import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const SliderComponent = () => {
  var settings = {
    dots: true,
    autoplay:true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div>
      <Slider {...settings}>
        <div className="!flex items-center mt-10 bg-gray-100">
          <div className="flex flex-col justify-center items-center p-8">
            <div className="text-5xl font-bold">
              En İyi ve En Kaliteli Ayakkabılar Burada
            </div>
            <p className="mt-5">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Laboriosam consectetur sapiente dolores quibusdam laborum qui enim
              temporibus unde iste architecto.
            </p>
            <button className="flex justify-center items-center cursor-pointer text-2xl rounded-3xl w-[200px] bg-gray-200 p-3 mt-5 hover:bg-gray-300 transition duration-300 ease-in-out 1000">
              İncele
            </button>
          </div>
          <img
            className="w-auto h-130 p-5 rounded-4xl"
            src="/images/-1x-1.webp"
            alt=""
          />
        </div>
        <div className="!flex items-center mt-10 bg-gray-100">
          <div className="flex flex-col justify-center items-center p-8">
            <div className="text-5xl font-bold">
              En İyi ve En Kaliteli Ayakkabılar Burada
            </div>
            <p className="mt-5">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Laboriosam consectetur sapiente dolores quibusdam laborum qui enim
              temporibus unde iste architecto.
            </p>
            <button className="flex justify-center items-center cursor-pointer text-2xl rounded-3xl w-[200px] bg-gray-200 p-3 mt-5 hover:bg-gray-300 transition duration-300 ease-in-out 1000">
              İncele
            </button>
          </div>
          <img
            className="w-auto h-130 p-5 rounded-4xl"
            src="/images/nike-joyride.avif"
            alt=""
          />
        </div>
        <div className="!flex items-center mt-10 bg-gray-100">
          <div className="flex flex-col justify-center items-center p-8">
            <div className="text-5xl font-bold">
              En İyi ve En Kaliteli Ayakkabılar Burada
            </div>
            <p className="mt-5">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Laboriosam consectetur sapiente dolores quibusdam laborum qui enim
              temporibus unde iste architecto.
            </p>
            <button className="flex justify-center items-center cursor-pointer text-2xl rounded-3xl w-[200px] bg-gray-200 p-3 mt-5 hover:bg-gray-300 transition duration-300 ease-in-out 1000">
              İncele
            </button>
          </div>
          <img
            className="w-auto h-130 p-5 rounded-4xl"
            src="/images/s-l1200.jpg"
            alt=""
          />
        </div>

        <div className="!flex items-center mt-10 bg-gray-100">
          <div className="flex flex-col justify-center items-center p-8">
            <div className="text-5xl font-bold">
              En İyi ve En Kaliteli Ayakkabılar Burada
            </div>
            <p className="mt-5">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Laboriosam consectetur sapiente dolores quibusdam laborum qui enim
              temporibus unde iste architecto.
            </p>
            <button className="flex justify-center items-center cursor-pointer text-2xl rounded-3xl w-[200px] bg-gray-200 p-3 mt-5 hover:bg-gray-300 transition duration-300 ease-in-out 1000">
              İncele
            </button>
          </div>
          <img
            className="w-auto h-130 p-5 rounded-4xl"
            src="/images/erkek-ayakkabıları-giysileri-ve-aksesuarları.avif"
            alt=""
          />
        </div>
      </Slider>
    </div>
  );
};

export default SliderComponent;
