// import React from 'react'

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";

const Reviews = () => {

    const reviews = [
        {
            review:
            "Each day, I’m inspired by my colleagues to drive innovation that accomplishes this. HireSphere fosters an environment of trust and support where I can drive customer success.",
            name: "Nitin Sharma",
            company: "Accenture",
        },
        {
            review:
            "HireSphere is an ever-changing workplace, striving to innovate by bringing employers and candidates together. We are dedicated to improving our clients’ lives as well as our own employees.",
            name: "Suraj Arya",
            company: "Google",
        },
        {
            review:
            "The platform helped me find opportunities that perfectly matched my skills. The application process was seamless and efficient.",
            name: "Priya Verma",
            company: "Microsoft",
        },
        {
            review:
            "As a recruiter, HireSphere has significantly reduced our hiring time. The quality of candidates we receive is outstanding.",
            name: "Rahul Mehta",
            company: "Amazon",
        },
        {
            review:
            "The personalized job recommendations saved me hours of searching. I landed my dream role within a few weeks.",
            name: "Anjali Gupta",
            company: "Infosys",
        },
        {
            review:
            "HireSphere provides a modern and intuitive experience. It connects talented professionals with companies that truly value their skills.",
            name: "Vikram Singh",
            company: "TCS",
        },
        {
            review:
            "I appreciate the transparency and ease of communication throughout the hiring process. Everything felt smooth and professional.",
            name: "Rohan Kapoor",
            company: "Adobe",
        },
        {
            review:
            "The dashboard makes managing applications incredibly simple. It's one of the best recruitment platforms I've used.",
            name: "Sneha Patel",
            company: "Wipro",
        },
        {
            review:
            "The quality of job listings and company insights helped me make informed career decisions with confidence.",
            name: "Amit Khanna",
            company: "IBM",
        },
        {
            review:
            "HireSphere's smart matching system connected us with highly qualified candidates faster than any other platform we've tried.",
            name: "Karan Malhotra",
            company: "Deloitte",
        },
    ];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % reviews.length);
        }, 10000);

        return () => clearInterval(interval)
    }, [reviews.length]);

    const nextReview = () => {
        setCurrent((prev) => (prev + 1) % reviews.length);
    }

    const prevReview = () => {
        setCurrent((prev) => 
            prev === 0 ? reviews.length - 1 : prev - 1
        );
    }
 
    return (
        <section className="relative overflow-hidden bg-[#F8F8F8] py-20 px-5">
            <div className="max-w-5xl mx-auto text-center">

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                Why Customers Love Us
                </h2>

                <p className="text-gray-500 mt-3">
                What our customers say about us
                </p>

                <div className="mt-16 flex items-center justify-center gap-3 sm:gap-8">

                <button
                    onClick={prevReview}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition"
                >
                    <RiArrowLeftSLine size={28} />
                </button>

                <div className="max-w-3xl min-h-62.5 flex items-center">
                    <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                        className="w-full"
                    >
                        <p className="text-lg sm:text-xl italic text-gray-700 leading-relaxed">
                        "{reviews[current].review}"
                        </p>

                        <h3 className="mt-10 text-2xl font-bold">
                        {reviews[current].name}
                        </h3>

                        <p className="text-gray-500 mt-2">
                        {reviews[current].company}
                        </p>
                    </motion.div>
                    </AnimatePresence>
                </div>

                <button
                    onClick={nextReview}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white transition"
                >
                    <RiArrowRightSLine size={28} />
                </button>

                </div>
            </div>
        </section>
    );
}

export default Reviews