"use client";
import { useState } from "react";
import Logo from "@/components/SharedComponents/Logo";
import SidebarItem from "../../../components/Dashboard/SidebarItem";
import { useRouter } from "next/navigation";
import { Loader } from "@/components";
import { useLoader } from "@/hooks/Loader";
import Image from "next/image";

interface SidebarProps {
  isMobileSidebarOpen: boolean;
  onSidebarClose: (event?: React.MouseEvent<HTMLElement>) => void;
  isSidebarOpen: boolean;
  activeTab: string;
  hideMenu: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
}
const Sidebar: React.FC<SidebarProps> = ({
  isMobileSidebarOpen,
  onSidebarClose,
  isSidebarOpen,
  activeTab = "",
  hideMenu = false,
  onCollapseChange,  // Destructure the new prop
}) => {
  const router = useRouter();
  const { loading } = useLoader();

  // Sidebar Collapse State
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const toggleMenu = (menu: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  // Handle collapse toggle
  const handleCollapseToggle = () => {
    const newCollapseState = !isCollapsed;
    setIsCollapsed(newCollapseState);

    if (onCollapseChange) {
      onCollapseChange(newCollapseState);
    }
  };
  return (
    <>
      <div
        className={`h-full transition-all duration-300 z-50 flex flex-col items-center 
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 
          ${!isSidebarOpen ? "w-12" : "w-full"} bg-white border-r border-gray-300`}
      >
        {/* Logo (Always Visible) */}
        <div className="px-4 flex justify-center bg-white">
          <Logo
            src="/Detox-Health-Cap.png"
            alt="Company Logo"
            className="mb-4 lg:mt-8 w-20"
            width={120}
            height={70}
          />
        </div>

        {/* Collapse Button (Always Visible) */}
        <button
          className="absolute -right-5 mt-[73px] z-50 rounded-full flex items-center justify-center p-2"
          onClick={handleCollapseToggle}
        >
          <Image src="/sidebar_collapse.svg" alt="Toggle Sidebar" width={20} height={20} />
        </button>

        {/* Sidebar Menu (Hidden When Collapsed) */}
        {isSidebarOpen && (

          <nav className={`${hideMenu ? "hidden" : ""} mt-6 w-full`}>

            <SidebarItem
              label="Dashboard"
              isActive={activeTab === "/dashboard"}
              iconPath="/sidebar-icons/dashboard_icon_inactive.svg"
              activeIconPath="/sidebar-icons/dashboard_icon.png"
              onClick={() => router.push("/dashboard")}
            />
            <SidebarItem
              label="User Management"
              isActive={["/users"].includes(activeTab)}
              iconPath="/sidebar-icons/user_master_icon_inactive.svg"
              activeIconPath="/sidebar-icons/user_master_icon_active.svg"
              isOpen={openMenus["Users"] ?? false}
              toggleOpen={() => toggleMenu("Users")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Users"] && (
                <>
                  <SubMenuItem label="User List" routePath="/users" isActive={activeTab === "/users" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Catalogue"
              isActive={["/addproduct", "productlist", "/categories", "/brands"].includes(activeTab)}
              iconPath="/sidebar-icons/branchmaster_icon_inactive.svg"
              activeIconPath="/sidebar-icons/branchmaster_icon_active.svg"
              isOpen={openMenus["Catalogue"] ?? false}
              toggleOpen={() => toggleMenu("Catalogue")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Catalogue"] && (
                <>
                  <SubMenuItem label="Category List" routePath="/categorylist" isActive={activeTab === "/categorylist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Add Category" routePath="/categories" isActive={activeTab === "/categories" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="SubCategory List" routePath="/subcategorylist" isActive={activeTab === "/subcategorylist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Add SubCategory" routePath="/subcategories" isActive={activeTab === "/subcategories" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Product" routePath="/addproduct" isActive={activeTab === "/addproduct" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Product List" routePath="/productlist" isActive={activeTab === "/productlist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Brand" routePath="/brands" isActive={activeTab === "/brands" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Brand List" routePath="/brandlist" isActive={activeTab === "/brandlist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Banners & Promotions"
              isActive={["/banners"].includes(activeTab)}
              iconPath="/sidebar-icons/financial_icon_inactive.svg"
              activeIconPath="/sidebar-icons/financial_icon_active.svg"
              isOpen={openMenus["Banners"] ?? false}
              toggleOpen={() => toggleMenu("Banners")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Banners"] && (
                <>
                  <SubMenuItem label="Banners" routePath="/banners" isActive={activeTab === "/banners" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Banner List" routePath="/bannerlist" isActive={activeTab === "/bannerlist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Blogs"
              isActive={["/blogs"].includes(activeTab)}
              iconPath="/sidebar-icons/financial_icon_inactive.svg"
              activeIconPath="/sidebar-icons/financial_icon_active.svg"
              isOpen={openMenus["Blogs"] ?? false}
              toggleOpen={() => toggleMenu("Blogs")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Blogs"] && (
                <>
                  <SubMenuItem label="Add Blog" routePath="/blogs" isActive={activeTab === "/blogs" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Blog List" routePath="/bloglist" isActive={activeTab === "/bloglist" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Order Management"
              isActive={["/orders", "/transactions"].includes(activeTab)}
              iconPath="/sidebar-icons/financial_icon_inactive.svg"
              activeIconPath="/sidebar-icons/financial_icon_active.svg"
              isOpen={openMenus["Orders"] ?? false}
              toggleOpen={() => toggleMenu("Orders")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Orders"] && (
                <>
                  <SubMenuItem label="Orders" routePath="/orders" isActive={activeTab === "/orders" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  <SubMenuItem label="Transactions" routePath="/transactions" isActive={activeTab === "/transactions" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Offers"
              isActive={["/coupon"].includes(activeTab)}
              iconPath="/sidebar-icons/financial_icon_inactive.svg"
              activeIconPath="/sidebar-icons/financial_icon_active.svg"
              isOpen={openMenus["Coupons"] ?? false}
              toggleOpen={() => toggleMenu("Coupons")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Coupons"] && (
                <>
                  <SubMenuItem label="Coupons" routePath="/coupon" isActive={activeTab === "/coupon" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                  {/* <SubMenuItem label="Transactions" routePath="/transactions" isActive={activeTab === "/transactions" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" /> */}
                </>
              )}
            </SidebarItem>
            <SidebarItem
              label="Reviews"
              isActive={["/review"].includes(activeTab)}
              iconPath="/sidebar-icons/financial_icon_inactive.svg"
              activeIconPath="/sidebar-icons/financial_icon_active.svg"
              isOpen={openMenus["Review"] ?? false}
              toggleOpen={() => toggleMenu("Review")}
            >
              <hr className="ml-10 border-gray-300" />
              {openMenus["Review"] && (
                <>
                  <SubMenuItem label="Review List" routePath="/review" isActive={activeTab === "/review" || activeTab === "/"} />
                  <hr className="ml-10 border-gray-300" />
                </>
              )}
            </SidebarItem>




          </nav>


        )}

      </div>

      {/* Overlay for mobile sidebar */}
      <button
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 ${isMobileSidebarOpen ? "block" : "hidden"} lg:hidden`}
        onClick={onSidebarClose}
        tabIndex={0}
        aria-label="Close sidebar"
      />

      <Loader isOpen={loading} />
    </>
  );
};

export default Sidebar;

// SubMenu Item Component
interface SubMenuItemProps {
  label: string;
  routePath?: string;
  isActive?: boolean;
}

export const SubMenuItem: React.FC<SubMenuItemProps> = ({
  label,
  routePath,
  isActive,
}) => {
  const router = useRouter();

  return (
    <div >
      <button
        className={`w-full  py-2 pl-[35px] text-sm text-left border-l-4 ${isActive ? "bg-[#F5F7FD] text-green-700 border-green-500" : "border-transparent"
          } hover:bg-green-100 cursor-pointer`}
        onClick={() => {
          if (routePath) {
            router.push(routePath);
          }
        }}
        tabIndex={0}
        aria-label={`Navigate to ${routePath ?? "page"}`}
      >
        {label}
      </button>

    </div>

  );
};