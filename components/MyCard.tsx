import React from "react";
import Image from "next/image";
import ITME from "@/assets/image/ITME.png";
import {
  FaFacebook,
  FaSquareXTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGoogle,
} from "react-icons/fa6";

export default function MyCard() {
  return (
    <div
      className="w-85
      bg-gradient-to-b from-[#1c1c1f] to-[#141417]
      rounded-[30px]
      p-8
      shadow-xl
      text-white
      border border-gray-700"
    >
      <h2 className="text-xl font-semibold mb-4 text-white">
        <span className="text-orange-500">P</span>hatsapong
      </h2>

      <div className="flex justify-center mb-4">
        <div
          style={{
            borderRadius: "10px",
            width: 280,
            height: 420,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src={ITME}
            alt="Profile Picture"
            width={280}
            height={420}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>

      <p className="text-white text-sm mb-1 text-center">
        STU ID: 6519410008
      </p>

      <p className="text-gray-400 text-sm mb-4 text-center">
        Fullstack Web Developer
      </p>

      {/* Social Icons */}
      <div className="flex justify-center gap-5 text-xl mb-6">
        {/* Facebook */}
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="transition duration-300 hover:scale-110 hover:text-blue-500 hover:drop-shadow-[0_0_12px_#3b82f6]"
        >
          <FaFacebook />
        </a>

        {/* X */}
        <a
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X"
          className="transition duration-300 hover:scale-110 hover:text-white hover:drop-shadow-[0_0_12px_white]"
        >
          <FaSquareXTwitter />
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="transition duration-300 hover:scale-110 hover:text-pink-500 hover:drop-shadow-[0_0_12px_#ec4899]"
        >
          <FaInstagram />
        </a>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com/in"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="transition duration-300 hover:scale-110 hover:text-blue-400 hover:drop-shadow-[0_0_12px_#60a5fa]"
        >
          <FaLinkedinIn />
        </a>

        {/* Gmail */}
        <a
          href="mailto:modkak98@gmail.com"
          aria-label="Email"
          className="transition duration-300 hover:scale-110 hover:text-red-500 hover:drop-shadow-[0_0_12px_#ef4444]"
        >
          <FaGoogle />
        </a>
      </div>

      <button className="bg-orange-500 hover:bg-orange-600 hover:shadow-[0_0_20px_#f97316] text-black py-2 px-6 rounded-xl w-full transition duration-300">
        HIRE ME !
      </button>
    </div>
  );
}