import React from "react";
import Image from "next/image";
import ITME from "@/assets/image/ITME.png"
import {
  FaFacebook,
  FaSquareXTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGoogle,
} from "react-icons/fa6";

export default function MyCard() {
  return (
    <div className="w-85
                    bg-linear-to-b from-[#1c1c1f] to-[#141417]
                    rounded-[30px]
                    p-8
                    shadow-xl
                    text-white">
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

      <p className="text-white text-sm mb-1 text-center">STU ID: 6519410008</p>

      <p className="text-gray-400 text-sm mb-4 text-center">
        Fullstack Web Developer
      </p>

      <div className="flex justify-center gap-4 text-lg mb-6">
        <span>
          <FaFacebook />
        </span>
        <span>
          <FaSquareXTwitter />
        </span>
        <span>
          <FaInstagram />
        </span>
        <span>
          <FaLinkedinIn />
        </span>
        <span>
          <FaGoogle />
        </span>
      </div>

      <button className="bg-orange-500 hover:bg-orange-600 text-black py-2 px-6 rounded-xl w-full transition">
        HIRE ME !
      </button>
    </div>
  );
}