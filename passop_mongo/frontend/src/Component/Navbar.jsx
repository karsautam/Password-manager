import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-purple-500 flex justify-between items-center px-4'>
            {/* Logo */}
            <div className="logo  w-9 h-7">
                <img src="/logo32.png" alt="Logo" />
            </div>

            {/* Navigation Links */}
            <ul className='flex gap-6'>
                <li className='p-3 hover:bg-purple-900 hover:text-white'><a href="#">Home</a></li>
                <li className='p-3 hover:bg-purple-900 hover:text-white'><a href="#">About</a></li>
                <li className='p-3 hover:bg-purple-900 hover:text-white'><a href="#">Contact</a></li>
            </ul>

            {/* GitHub Link */}
            <div className="github-link p-3">
                <a 
                    href="https://github.com/your-github-username" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className='hover:text-white flex items-center gap-1'
                >
                    <img src="/github.jpg" alt="GitHub" className='w-9 h-8 rounded-lg' />
                    GitHub
                </a>
            </div>
        </nav>
    )
}

export default Navbar
