
"use client"

import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

type ContactFormData = {
    name: string;
    email: string;
    message: string;
}

export default function ContactForm() {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>()

    const onSubmit = async (data: ContactFormData) => {

        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message.")
            }

            toast.success(result.message || "Message sent successfully!")
            reset()

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            )
        }
    }

    return (
        <div>
            <form
                className="flex flex-col gap-4"
                onSubmit={handleSubmit(onSubmit)}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-neutral-900">
                        Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        placeholder="Enter your name..."
                        className="w-full rounded-md border border-black/15 p-2.5 text-sm outline-none transition focus:border-[#BD6724]"
                        {...register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 3,
                                message: "Name must contain at least 3 characters",
                            },
                        })}
                    />

                    {errors.name && (
                        <p className="text-sm text-red-500">{errors.name.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-neutral-900">
                        E-Mail
                    </label>

                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email..."
                        className="w-full rounded-md border border-black/15 p-2.5 text-sm outline-none transition focus:border-[#BD6724]"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Enter a valid email address.",
                            },
                        })}
                    />

                    {errors.email && (
                        <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-neutral-900">
                        Message
                    </label>

                    <textarea
                        id="message"
                        placeholder="Enter your message..."
                        rows={6}
                        className="w-full rounded-md border border-black/15 p-2.5 text-sm outline-none transition focus:border-[#BD6724]"
                        {...register("message", {
                            required: "Message is required",
                            minLength: {
                                value: 10,
                                message: "Message must contain at least 10 characters",
                            },
                        })}
                    />

                    {errors.message && (
                        <p className="text-sm text-red-500">{errors.message.message}</p>
                    )}
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full cursor-pointer rounded-lg bg-[#BD6724] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#793206] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-base"
                    >
                        {isSubmitting ? "Sending..." : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    )
}
