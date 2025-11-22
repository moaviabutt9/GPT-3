import React from "react";

import { useState } from "react";

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="nav-container container py-3 d-flex justify-content-between align-items-center">
            {/* LEFT SIDE */}
            <div className="d-flex align-items-center gap-4">
                <img src="/GPT-3.png" alt="Logo" className="nav-logo" />

                {/* Desktop Links */}
                <ul className="nav-links d-none d-md-flex list-unstyled gap-4 mb-0">
                    <li>Home</li>
                    <li>What is GPT?</li>
                    <li>Open AI</li>
                    <li>Case Studies</li>
                    <li>Library</li>
                </ul>
            </div>

            {/* RIGHT SIDE */}
            <div className="d-flex align-items-center gap-3">
                <p className="sign-in mb-0 d-none d-md-block text-light">Sign in</p>
                <button className="btn btn-warning sign-up-btn d-none d-md-block px-4 py-2 fs-5 fw-medium text-light">Sign up</button>

                {/* Hamburger for mobile */}
                <button className="hamburger d-md-none" onClick={toggleMenu}>
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="mobile-menu d-md-none">
                    <ul className="list-unstyled mb-0">
                        <li onClick={toggleMenu}>Home</li>
                        <li onClick={toggleMenu}>What is GPT?</li>
                        <li onClick={toggleMenu}>Open AI</li>
                        <li onClick={toggleMenu}>Case Studies</li>
                        <li onClick={toggleMenu}>Library</li>
                        <li className="mt-2">
                            <p className="sign-in mb-1">Sign in</p>
                            <button className="btn btn-warning sign-up-btn text-light">Sign up</button>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Nav;
