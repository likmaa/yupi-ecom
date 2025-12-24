"use client";

import React, { useEffect, useState, useRef } from "react";
import Sidebar from "../../app/dashboard/components/Sidebar";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

import { useLoader } from "@/hooks/Loader";
import { Loader } from "..";
import Logo from "@/components/SharedComponents/Logo";
import { HandleLogOut } from "../../utils/userLogout";
import configObj from "@/utils/config";
import { validateSession } from "@/libs/sharedService";
import { clearLocalStorage } from "@/utils/clearStorage";
import { RolePriviledge } from "@/context/RolePriviledge";
import { Privilege } from "@/types/types";
import { useAuth } from "@/context/AuthContext";

interface DashboardLayoutProps {
  children: React.ReactNode;
  hideMenu?: boolean;
  hideSidebar?: boolean;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  hideMenu = false,
  hideSidebar,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  let pathname = usePathname() ?? "";
  const pathIndex = pathname.lastIndexOf("/");
  pathname = pathname.substring(pathIndex);
  const router = useRouter();
  const { loading, showLoader, hideLoader } = useLoader();
  const routerRef = useRef(router);
  const showLoaderRef = useRef(showLoader);
  const hideLoaderRef = useRef(hideLoader);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [scrolling, setScrolling] = useState(false);
  const [isSidebarCollapsed, setISSidebarCollapsed] = useState(false);
  const { user } = useAuth();
  const token = user.token;
  const email = user.email;
  const username = user.username;
  const handleCollapseChange = (collapsed: boolean) => {
    setISSidebarCollapsed(collapsed);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);
  useEffect(() => {
    const validateUserSession = async () => {
      const res = await validateSession(
        email || "",
        token,
        showLoaderRef.current,
        hideLoaderRef.current
      );
      if (res.status !== 200) {
        clearLocalStorage();
        routerRef.current.push("/login"); // Use routerRef instead of direct router
      }
      // Optionally, you can handle other status codes or messages here if needed
    };

    if (email && token) {
      validateUserSession();
    } else {
      // routerRef.current.push("/login"); // Use routerRef instead of direct router
    }
    if (hideSidebar) {
      setISSidebarCollapsed(true);
    }
  }, [email, token]);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const handleClickProfile = () => setMenuOpen((prev) => !prev);

  const handleLogout = () => {
    HandleLogOut(email, token, showLoader, hideLoader, configObj, (url) =>
      router.push(url)
    );
  };

  return (
    <div className="bg-[#F5F7FD] overflow-hidden w-full h-screen flex">
      {!hideSidebar && (
        <>
          <div
            className={`top-0 left-0 h-screen overflow-y-auto overflow-x-hidden ${isSidebarCollapsed ? "lg:hidden" : "lg:block w-[20%]"
              } hidden`}
          >
            <Sidebar
              isSidebarOpen={!isSidebarCollapsed}
              isMobileSidebarOpen={false}
              onSidebarClose={() => false}
              activeTab={pathname || ""}
              hideMenu={hideMenu}
              onCollapseChange={handleCollapseChange}
            // privileges={privileges}
            // products={products}
            />
          </div>
          {isSidebarCollapsed && (
            <div className="flex flex-col fixed z-50 items-baseline top-16">
              <button
                className="p-2 mt-4 left-[-10] relative group"
                onClick={() => setISSidebarCollapsed(false)}
                aria-label="Open Sidebar"
              >
                <Image
                  className="rotate-180"
                  src="/sidebar_collapse.svg"
                  alt="Toggle Sidebar"
                  width={25}
                  height={25}
                />
                <span className="absolute left-full w-[100px] ml-2 px-1 py-1 text-white text-xs bg-green-400 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  Expand Sidebar
                </span>
              </button>
            </div>
          )}
        </>
      )}

      <div
        className={`${isSidebarCollapsed ? "lg:w-[100%]" : "lg:w-[80%]"
          } ml-auto flex flex-col h-screen`}
      >
        <div
          className={`fixed top-0 ${isSidebarCollapsed ? "w-full" : "lg:w-[80%]"
            } w-full z-50 bg-white shadow-md ${scrolling ? "bg-white shadow-md" : ""
            } mb-10`}
        >
          <div
            className={`flex flex-row  items-center px-6 py-4 ${isSidebarCollapsed ? "justify-between" : "justify-end"
              }`}
          >
            {isSidebarCollapsed && (
              <Logo
                src="/Detox-Health-Cap.png"
                alt="Company Logo"
                width={240}
                height={70}
              />
            )}

            <div
              className="relative flex justify-end items-center"
              ref={profileMenuRef}
            >
              <button
                onClick={handleClickProfile}
                className="flex flex-row items-center space-x-3 focus:outline-none"
              >
                <Image
                  src="/avatar.png"
                  alt="User Avatar"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div className="flex flex-row text-left">
                  <span className="text-blue-700 font-bold text-base mr-1">
                    Welcome
                  </span>
                  <span className="text-gray-600 font-semibold text-base">
                    {username}
                  </span>
                </div>
                <span className="text-gray-600 text-xl ml-2 relative">
                  <Image
                    src={
                      menuOpen
                        ? "/profile_up_arrow.svg"
                        : "/profile_down_arrow.svg"
                    }
                    alt="Profile Toggle Arrow"
                    width={15}
                    height={15}
                  />
                </span>
              </button>
              {menuOpen && (
                <div
                  className="absolute right-0 mr-3 w-56 mt-32 bg-white shadow-lg rounded-lg border border-gray-300 overflow-hidden z-50"
                  style={{
                    borderRadius: "10px",
                    boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.16)",
                  }}
                >
                  {/* <button className="flex items-center py-3 px-5 text-sm hover:bg-gray-100 border-b border-gray-300 w-full">
                    <Image
                      src="/change_password.svg"
                      alt="Change Password"
                      className="mr-3 text-lg"
                      width={20}
                      height={20}
                    />
                    <span className="font-medium">Change Password</span>
                  </button> */}
                  <button
                    className="flex items-center py-3 px-5 text-base hover:bg-gray-100 w-full text-left"
                    onClick={handleLogout}
                  >
                    <Image
                      src="/logout.svg"
                      alt="Logout"
                      className="mr-3 text-lg"
                      width={20}
                      height={20}
                    />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* <RolePriviledge> */}
        <div className="bg-[#F5F7FD] min-h-screen pt-20 px-6 overflow-auto">
          {children}
        </div>
        {/* </RolePriviledge> */}
      </div>
      <Loader isOpen={loading} />
    </div>
  );
};

export default DashboardLayout;
