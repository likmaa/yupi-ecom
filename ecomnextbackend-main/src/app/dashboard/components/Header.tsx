import React from 'react';

interface HeaderProps {
  toggleMobileSidebar: () => void;
}

 /** Component to render Header in common Dashboard layout */
const Header: React.FC<HeaderProps> = ({ toggleMobileSidebar }) => {
  return (
    <div className="sticky bg-white shadow px-4 py-2 flex items-center justify-between">
      <button onClick={toggleMobileSidebar} className="lg:hidden">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
        </svg>
      </button>
      <div className="flex items-center d-hidden">
        <input type="text" placeholder="Search..." className="px-4 py-2 border rounded-md" />
      </div>
    </div>
  );
};

export default Header;
