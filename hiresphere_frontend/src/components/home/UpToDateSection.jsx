
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { RiArrowRightSLine } from "react-icons/ri"
import z from "zod";
import api from "../../api/api";
import toast from "react-hot-toast";

const UpToDateSection = () => {
    const [registering, setRegistering] = useState(false);

    const schema = z.object({
        email: z.string().min(1, "Email is required").email("Enter a valid email address")
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data) => {
        const toastId = toast.loading("Subscribing...");

        try {
            await api.post(
                "/api/all/register-email-unauthorized-user",
                {
                    email: data.email,
                }
            );

            toast.success(
                "Successfully subscribed!",
                { id: toastId }
            );

            reset();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to subscribe",
                { id: toastId }
            );
            console.error(errors);
            
        } finally {
            setRegistering(false);
        }
    };

    return (
        <div className="px-5 sm:px-10 lg:px-15 py-10 bg-white w-full relative mb-5">
            <div className="mt-10 sm:mt-20 flex flex-col items-center text-center gap-8">
                <div>
                    <h1 className="font-poppins text-[2rem] sm:text-[3rem] font-bold">
                        Stay Up to Date
                    </h1>

                    <p className="text-sm sm:text-base text-gray-600 mt-2">
                        Subscribe to our newsletter to receive our weekly feed.
                    </p>
                </div>

                {/* Image */}
                <div className="w-45 sm:w-55">
                    <img
                        src="https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/subscribe.png"
                        alt="newsletter"
                        className="w-full h-auto"
                    />
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)} 
                    className="w-full max-w-2xl">
                    <div className="flex flex-col sm:flex-row gap-4 items-center">

                        <input
                            {...register("email")}
                            type="email"
                            placeholder="Enter your email..."
                            className="
                                w-full
                                px-5
                                py-4
                                rounded-full
                                border
                                border-gray-300
                                outline-none
                                focus:ring-2
                                focus:ring-[#0969c3]
                                font-poppins
                            "
                        />

                        <button
                            type="submit"
                            disabled={registering}
                            className="
                                bg-[#0969c3]
                                text-white
                                font-poppins
                                font-semibold
                                px-6
                                py-4
                                rounded-full
                                flex
                                items-center
                                gap-2
                                hover:bg-[#002745]
                                transition-all
                                duration-300
                                whitespace-nowrap
                            "
                        >
                            {registering ? "Subscribing.." : "Subscribe"}
                            <RiArrowRightSLine />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UpToDateSection