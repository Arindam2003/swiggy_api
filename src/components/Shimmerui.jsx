import React from "react";

const ShimmerUI = () => {
    return (
        <div className="animate-pulse bg-gray-50 min-h-screen mt-10">
            {/* Header */}
            <header className="w-full bg-white shadow p-4 flex items-center justify-between">
                {/* Logo */}
                <div className="h-8 w-24 bg-gray-200 rounded-md" />

                {/* Search Bar */}
                <div className="flex-1 mx-6">
                    <div className="h-8 w-full bg-gray-200 rounded-md" />
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4">
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                </div>
            </header>

            {/* Restaurant Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
                {Array(8)
                    .fill("")
                    .map((_, index) => (
                        <div
                            key={index}
                            className=" rounded-xl p-4 bg-white shadow-sm"
                        >
                            <div className="h-32 bg-gray-200 rounded-lg mb-3" /> {/* Image */}
                            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" /> {/* Title */}
                            <div className="h-4 bg-gray-200 rounded w-1/2" /> {/* Subtitle */}
                        </div>
                    ))}
            </div>

            {/* Bottom Nav (for mobile feel) */}
            <div className="fixed bottom-0 w-full bg-white shadow-md flex justify-around p-3">
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
            </div>
        </div>
    );
};

export default ShimmerUI;
