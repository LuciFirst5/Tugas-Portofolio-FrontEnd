'use client'; 

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { FaYoutube, FaGithub, FaInstagram } from 'react-icons/fa';

export default function HeroSection() {
  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 px-[10%] pt-24 md:pt-0"
    >
      <div className="home-text text-center md:text-left">
        <h1 className="text-4xl font-bold">Hai, saya <span className="text-primary-green">Luis Mickholi</span></h1>
        
        <h2 className="text-xl my-4 min-h-[2.5rem]">
          aku adalah{' '}
          <TypeAnimation
            sequence={[
              "Frontend Developer", 2000,
              "Backend Developer", 2000,
              "Mobile Programmer", 2000,
              "Honkai Star-Rail Player", 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-primary-green"
          />
        </h2>
        
        <div className="social-icons flex gap-4 text-3xl justify-center md:justify-start">
          <a href="https://www.youtube.com/@luism7706/featured" target="_blank" className="hover:text-primary-green"><FaYoutube /></a>
          <a href="https://github.com/LuciFirst5" target="_blank" className="hover:text-primary-green"><FaGithub /></a>
          <a href="https://www.instagram.com/luismckhl?igsh=bTNzZTZic20ybTVn" target="_blank" className="hover:text-primary-green"><FaInstagram /></a>
        </div>
        
        <Link 
          href="#contact" 
          className="inline-block mt-5 py-2 px-4 bg-primary-green text-dark-blue font-bold rounded-lg hover:bg-emerald-400 transition-colors"
        >
          Hubungi Saya
        </Link>
      </div>

      <div className="home-img">
        {/* Container merah di belakang foto (sesuai desain Anda) */}
        <div className="bg-red-500 rounded-2xl p-4 shadow-lg"> 
          <Image
            src="/profile.jpg" 
            alt="profile"
            width={280}
            height={280}
            className="rounded-lg w-[200px] md:w-[280px] object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}