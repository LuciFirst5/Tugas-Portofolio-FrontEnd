'use client'; 

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { RiMenuLine, RiCloseLine } from 'react-icons/ri'; 

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Education", href: "#education" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full p-5 sm:px-24 bg-black/50 backdrop-blur-sm z-50 flex justify-between items-center">
      <Link href="#" className="text-2xl font-bold text-primary-green">
        Luis Mickholi
      </Link>

      <div onClick={toggleMenu} className="md:hidden text-3xl cursor-pointer">
        {isOpen ? <RiCloseLine /> : <RiMenuLine />}
      </div>

      <ul className="hidden md:flex space-x-8">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="font-medium hover:text-primary-green transition-colors">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <ul className={`md:hidden absolute top-full left-0 w-full bg-dark-blue text-center transition-all duration-300 ${isOpen ? 'left-0' : 'left-[-100%]'}`}>
        {navLinks.map((link) => (
          <li key={link.name} className="py-2">
            <Link href={link.href} onClick={() => setIsOpen(false)} className="block p-2 hover:text-primary-green">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}