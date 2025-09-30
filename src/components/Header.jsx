import React from 'react';

const Header = () => {
    const backgroundImage = 'https://i.ibb.co/3YpkkRhg/15.jpg';
    return (
        <div className=''>
            <header
                className="relative bg-cover bg-center text-white"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                {/* overlay for readability */}
                <div className="absolute inset-0 items-center " />

                <nav className="relative z-10 max-w-7xl mx-auto px-6 py-4 ">
                    <div className='flex items-center gap-2 justify-center '>
                        <img className='w-10' src="https://i.ibb.co/svPxQkc5/logo1.png" alt="" />
                        <span className="text-2xl font-bold  ">expresso Emporium</span>
                    </div>
                </nav>
            </header>
        </div>
    );
};

export default Header;