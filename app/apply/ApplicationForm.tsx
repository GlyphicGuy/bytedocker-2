"use client";

import { useEffect, useState } from "react";
import NeoAlert from "@/components/NeoAlert";

const initialFormData = {
    fullName: "",
    email: "",
    phone: "",
    experience: "entry",
    position: "",
    portfolio: "",
    linkedin: "",
    message: "",
};

export default function ApplicationForm() {
    const [formData, setFormData] = useState(initialFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [alertState, setAlertState] = useState<{
        type: "success" | "error";
        message: string;
        open: boolean;
    }>({ type: "success", message: "", open: false });

    useEffect(() => {
        if (!alertState.open) return;

        const timeoutId = window.setTimeout(() => {
            setAlertState((prev) => ({ ...prev, open: false }));
        }, 4500);

        return () => window.clearTimeout(timeoutId);
    }, [alertState.open]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch("/api/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setAlertState({
                    type: "success",
                    message: "Application submitted! We'll review it and get back to you soon.",
                    open: true,
                });
                setFormData(initialFormData);
            } else {
                setAlertState({
                    type: "error",
                    message: "Something went wrong. Please try again.",
                    open: true,
                });
            }
        } catch (err) {
            console.error("Submission error:", err);
            setAlertState({
                type: "error",
                message: "Submission failed. Please check your connection.",
                open: true,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <NeoAlert
                type={alertState.type}
                message={alertState.message}
                open={alertState.open}
                onClose={() => setAlertState((prev) => ({ ...prev, open: false }))}
            />
            <form
                className="border-[4px] border-black overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[8px_8px_0_#000]"
                onSubmit={handleSubmit}
            >
                {/* Full Name */}
                <div className="p-6 border-b-[4px] border-r-0 lg:border-r-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Full Name *
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="Your name"
                    />
                </div>

                {/* Email */}
                <div className="p-6 border-b-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Email *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="your@email.com"
                    />
                </div>

                {/* Phone */}
                <div className="p-6 border-b-[4px] border-r-0 lg:border-r-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="Your phone"
                    />
                </div>

                {/* Experience Level */}
                <div className="p-6 border-b-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Experience Level *
                    </label>
                    <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                    >
                        <option value="entry">Entry Level</option>
                        <option value="junior">Junior (1-3 years)</option>
                        <option value="mid">Mid Level (3-6 years)</option>
                        <option value="senior">Senior (6+ years)</option>
                    </select>
                </div>

                {/* Position Interest */}
                <div className="p-6 border-b-[4px] border-r-0 lg:border-r-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Position Interest *
                    </label>
                    <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="e.g., Frontend Developer"
                    />
                </div>

                {/* Portfolio */}
                <div className="p-6 border-b-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Portfolio Link *
                    </label>
                    <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="https://yourportfolio.com"
                    />
                </div>

                {/* LinkedIn */}
                <div className="p-6 border-b-[4px] border-r-0 lg:border-r-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        LinkedIn Profile *
                    </label>
                    <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition"
                        placeholder="https://linkedin.com/in/yourprofile"
                    />
                </div>

                {/* Message */}
                <div className="p-6 border-b-[4px] border-black bg-white">
                    <label className="block text-sm font-semibold text-black mb-2">
                        Additional Message *
                    </label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-black bg-background font-mono text-sm focus:outline-none focus:bg-white focus:border-accent-orange transition resize-none"
                        placeholder="Tell us why you're interested..."
                    />
                </div>

                {/* Submit Button */}
                <div className="p-6 col-span-1 lg:col-span-2 bg-accent-orange">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-8 py-4 bg-black text-accent-orange font-mono font-bold text-lg border-2 border-black hover:bg-accent-orange hover:text-black transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                    </button>
                </div>
            </form>
        </div>
    );
}
