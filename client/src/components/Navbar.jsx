import React from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Navbar = () => {
    const { navigate, token } = useAppContext()

    return (
        <div className="flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32">

            {/* Logo */}
            <img
                onClick={() => navigate('/')}
                src={assets.logo}
                alt="logo"
                className="w-32 sm:w-44 cursor-pointer brightness-110 hover:opacity-80 transition"
            />

            {/* Button */}
            <button
                onClick={() => navigate('/admin')}
                className="flex items-center gap-2 rounded-full text-sm cursor-pointer
                           bg-indigo-500 hover:bg-indigo-600 active:scale-95
                           text-white px-10 py-2.5 shadow-md shadow-indigo-500/20
                           transition-all"
            >
                {token ? 'Dashboard' : 'Login'}
                <img src={assets.arrow} alt="arrow" className="w-3 invert" />
            </button>

        </div>
    )
}

export default Navbar
