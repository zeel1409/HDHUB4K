import React from 'react'
import { NavLink } from 'react-router-dom'

export const Error = () => {
    return (
        <main>
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#141414] text-white">
                <h1 className="text-6xl font-black mb-4">404</h1>
                <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
                <p className="text-gray-400 mb-6">The page you are looking for does not exist.</p>
                <NavLink to="/" onClick={() => window.history.back()} style={{ color: "#fff" }} className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                    Go Back
                </NavLink>
            </div>
        </main>
    )
} 