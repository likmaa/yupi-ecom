"use client";
import Image from "next/image";
import React from "react";

interface SidebarItemProps {
  label: string;
  isActive?: boolean;
  iconPath?: string;
  activeIconPath?: string;
  children?: React.ReactNode;
  isOpen?: boolean;
  toggleOpen?: () => void;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  isActive,
  iconPath = "",
  activeIconPath = "",
  children,
  isOpen,
  toggleOpen,
  onClick,
}) => {

  return (
    <div className="relative">
      <button
        className={`flex items-center w-full px-4 py-2 text-sm text-left transition-colors duration-200 ${isActive ? "bg-[#F5F7FD] text-green-700" : "text-gray-700"
          } hover:bg-gray-200`}
        onClick={() => {
          if (toggleOpen) {
            toggleOpen();
          } else if (onClick) {
            onClick();
          }
        }}
      >
        <Image
          src={isActive ? activeIconPath : iconPath}
          alt="menu icon"
          width={20}
          height={20}
        />
        <span className="ml-6 flex-1">{label}</span>
        {children && (
          <span className="ml-auto">
            {isOpen ? (
              <Image src="/profile_up_arrow.svg" alt="Up Arrow" width={15} height={15} />
            ) : (
              <Image src="/profile_down_arrow.svg" alt="Down Arrow" width={15} height={15} />
            )}
          </span>
        )}
      </button>
      {(isOpen || isActive) && (
        <div className="pl-6 overflow-hidden transition-all duration-500 ease-in-out transform scale-y-100 opacity-100">
          {children}
        </div>
      )}
    </div>
  );
};

export default SidebarItem;
