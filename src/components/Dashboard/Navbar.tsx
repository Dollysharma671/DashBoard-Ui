"use client";

import { useState, useEffect, Fragment } from "react";
import { MdAccountCircle, MdLogout, MdSettings } from "react-icons/md";
import { Menu, Transition } from "@headlessui/react"; // tailwind friendly dropdown

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
      {/* Sidebar toggle for mobile */}
      <button
        className="md:hidden text-2xl text-gray-800 dark:text-gray-100"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      {/* Page Title */}
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        Admin Dashboard
      </h1>

      {/* Right section: Dark Mode + Profile */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Modern Toggle */}
        <div
          className="relative w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full cursor-pointer transition-colors duration-300"
          onClick={() => setIsDark(!isDark)}
        >
          <div
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${
              isDark ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </div>

        {/* Profile Dropdown */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-2 cursor-pointer">
            <MdAccountCircle className="w-8 h-8 text-gray-800 dark:text-gray-100" />
            <span className="text-gray-900 dark:text-gray-100 font-medium">
              Dolly Sharma
            </span>
          </Menu.Button>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-150"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 shadow-lg rounded-md py-2 z-50">
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`flex items-center gap-2 w-full px-4 py-2 text-sm ${
                      active ? "bg-gray-100 dark:bg-gray-600" : ""
                    }`}
                  >
                    <MdSettings /> Settings
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 ${
                      active ? "bg-gray-100 dark:bg-gray-600" : ""
                    }`}
                  >
                    <MdLogout /> Logout
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </div>
  );
}