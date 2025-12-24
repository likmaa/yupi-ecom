/* eslint-disable @typescript-eslint/no-empty-object-type */
//import Image from 'next/image';
"use client";
import Link from 'next/link';
import React from 'react';

interface FooterProps { }


 /** Component to render Footer in common Dashboard layout */
const Footer: React.FC<FooterProps> = () => {
    return (
        <div className="w-full footer-bg min-h-content z-50 text-black text-sm py-6 px-10 md:pb-4 font-poppins">
            <div>Copyright 2025 Redeyecreation</div>
            
        </div>
    );
};

export default Footer;
