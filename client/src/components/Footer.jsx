import React from "react";
import { assets, footer_data } from "../assets/assets";

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 bg-gray-950/90 border-t border-gray-800">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-800 text-gray-400">
        
        <div>
          <img src={assets.logo} alt="logo" className="w-32 sm:w-44" />
          <p className="max-w-[410px] mt-6 text-sm leading-relaxed text-gray-400">
            QuickBlog helps you discover, read, and share insightful stories
            written by creators from around the world. Explore fresh ideas,
            learn something new, and stay inspired every day.
          </p>
        </div>

        <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
          {footer_data.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-sm md:text-base text-gray-100 md:mb-5 mb-2 tracking-wide">
                {section.title}
              </h3>
              <ul className="text-xs md:text-sm space-y-1.5">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-indigo-400 hover:underline underline-offset-4 transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      <p className="py-4 text-center text-xs md:text-sm text-gray-500">
        Copyright 2025 ©{" "}
        <span className="text-indigo-400 font-medium">QuickBlog</span> — All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
