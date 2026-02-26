import Image from "next/image";
import IMG from "@/assets/image/image.png";

export default function Projects() {
  return (
    <div className="flex flex-col justify-center h-full w-full pl-4">
      <h2 className="text-4xl font-bold mb-10">
        Featured <span className="text-[#ff5722]">Projects</span>
      </h2>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold text-white">
          Manage Task App - fullstack web development
        </h3>

        <p className="text-[#8c8c8c] text-sm leading-relaxed max-w-2xl mb-6">
          Here&apos;s my latest project built with Next.js and Laravel, using
          TailwindCSS on the front-end. Watch the video to see the responsive
          landing page in action!
        </p>

        <div className="w-full flex justify-center">
          <Image
            src={IMG}
            alt="Featured Projects"
            width={620}
            height={337}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
