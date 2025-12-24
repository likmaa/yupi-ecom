"use client";

import React from "react";
import Image from "next/image";

/** Component that renders the Dashboard view.
 *  Passed as child to DashboardLayout component.
 */
interface DashboardViewProps {
  username: string;
}

const DashboardView: React.FC<DashboardViewProps> = ({ username }) => {
  return (
    <div className="relative w-full min-h-[calc(100vh-72px)] pt-[72px]">
      {/* Main Content */}
      <div className="flex flex-row gap-4 justify-center p-8">
        {/* Left Card */}
        <div
          className="relative rounded-xl w-1/4 flex flex-col justify-center items-center overflow-hidden bg-cover bg-center bg-no-repeat shadow-lg p-4"
          style={{ backgroundImage: "url('/First_Image_Background.svg')" }}
        >
          {/* Welcome Message */}
          <h2 className="text-black font-bold text-lg text-center mb-2">
            Hi {username}! <br /> Welcome to Admin Portal
          </h2>

          {/* Image */}
          <Image
            src="/First_Image.png"
            alt="Illustration"
            className="w-full h-auto object-cover"
            width={320}
            height={450}
          />
        </div>

        {/* Right Background Image */}
        <div className="relative rounded-xl w-3/4 flex justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Mask_Group_2.png')] bg-cover bg-center bg-no-repeat"></div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
