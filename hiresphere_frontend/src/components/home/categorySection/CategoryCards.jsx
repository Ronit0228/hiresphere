import { useEffect, useRef, useState } from "react";
import { AiFillProduct } from "react-icons/ai";
import { BsGraphUpArrow } from "react-icons/bs";
import { FaChartPie, FaRegCalendar, FaStethoscope, FaTerminal } from "react-icons/fa";
import { FaUsersRectangle } from "react-icons/fa6";
import { IoIosChatbubbles } from "react-icons/io";
import { LuBlocks } from "react-icons/lu";
import { PiUserSoundBold } from "react-icons/pi";
import { Link } from "react-router-dom";

const CategoryCards = () => {
  const cardData = [
    { logo: <FaChartPie />, title: "Business Development", opening: "1 open positions" },
    { logo: <FaTerminal />, title: "Software Engineer", opening: "55 open positions" },
    { logo: <AiFillProduct />, title: "Product Development", opening: "1 open positions" },
    { logo: <BsGraphUpArrow />, title: "Finance", opening: "10 open positions" },
    { logo: <FaRegCalendar />, title: "Project Management", opening: "20 open positions" },
    { logo: <PiUserSoundBold />, title: "Marketing & Communication", opening: "100 open positions" },
    { logo: <FaUsersRectangle />, title: "Human Resource", opening: "40 open positions" },
    { logo: <FaStethoscope />, title: "Healthcare", opening: "5 open positions" },
    { logo: <IoIosChatbubbles />, title: "Customer Service", opening: "78 open positions" },
    { logo: <LuBlocks />, title: "Construction", opening: "0 open positions" },
  ];

  const [active, setActive] = useState(0);
  const [cardsPerSlide, setCardsPerSlide] = useState(4);
  const [slideWidth, setSlideWidth] = useState(0); // ✅ state, not ref read during render
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // ✅ Single ResizeObserver handles both width tracking AND cardsPerSlide
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setSlideWidth(width);

      const newCardsPerSlide = width < 640 ? 1 : width < 1024 ? 3 : 4;
      // ✅ Reset active slide when layout changes — batched in same callback, no cascade
      setCardsPerSlide((prev) => {
        if (prev !== newCardsPerSlide) setActive(0);
        return newCardsPerSlide;
      });
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const totalSlides = Math.ceil(cardData.length / cardsPerSlide);

  return (
    <div className="mt-20 w-full">
      <div className="overflow-hidden" ref={containerRef}>
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${active * slideWidth}px)` }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div
              key={slideIndex}
              className="flex justify-center gap-5 shrink-0"
              style={{ width: `${slideWidth}px` }}
            >
              {cardData
                .slice(slideIndex * cardsPerSlide, slideIndex * cardsPerSlide + cardsPerSlide)
                .map((data, index) => (
                  <div
                    key={index}
                    className="
                      w-full sm:w-65 lg:w-80
                      xl:h-80 sm:h-60 h-60 lg:h-72
                      rounded-[30px] p-6
                      bg-[#EAF2FA]
                      hover:bg-[#002B55] hover:text-white
                      transition-all duration-300 cursor-pointer
                    "
                  >
                    <Link className="flex flex-col items-center h-full">
                      <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-3xl text-black">
                        {data.logo}
                      </div>
                      <h2 className="mt-6 text-xl font-semibold text-center">{data.title}</h2>
                      <p className="mt-auto text-sm">{data.opening}</p>
                    </Link>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-10">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              active === index ? "w-10 bg-[#161826]" : "w-3 bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryCards;