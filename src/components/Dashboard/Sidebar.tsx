"use client";

import { Button } from "../ui/button";
import {
  MdDashboard,
  MdPeople,
  MdSettings,
  MdLogout,
  MdArrowDropDown,
  MdArrowRight,
} from "react-icons/md";
import { useState } from "react";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const [active, setActive] = useState("Dashboard");
  const [showSettingsSubmenu, setShowSettingsSubmenu] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <MdDashboard /> },
    { name: "Users", icon: <MdPeople /> },
    {
      name: "Settings",
      icon: <MdSettings />,
      submenu: ["Profile", "Preferences", "Security"],
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 transition-opacity md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed md:relative top-0 left-0 h-screen w-64 bg-slate-900 text-white p-5 transform transition-transform duration-200 ease-in-out z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h2 className="text-xl font-bold mb-8">My Dashboard</h2>

        {/* Menu */}
        <div className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <div key={item.name}>
              <Button
                variant="ghost"
                className={`justify-between w-full gap-2 ${
                  active === item.name ? "bg-slate-700" : "hover:bg-slate-700"
                }`}
                onClick={() => {
                  setActive(item.name);
                  if (item.submenu) setShowSettingsSubmenu(!showSettingsSubmenu);
                  else setIsOpen(false);
                }}
              >
                <div className="flex items-center gap-2">
                  {item.icon} {item.name}
                </div>
                {item.submenu &&
                  (showSettingsSubmenu ? <MdArrowDropDown /> : <MdArrowRight />)}
              </Button>

              {/* Submenu */}
              {item.submenu && showSettingsSubmenu && active === item.name && (
                <div className="ml-6 flex flex-col gap-1 mt-1">
                  {item.submenu.map((sub) => (
                    <Button
                      key={sub}
                      variant="ghost"
                      className="justify-start gap-2 text-sm hover:bg-slate-700"
                      onClick={() => {
                        setActive(sub);
                        setIsOpen(false);
                      }}
                    >
                      {sub}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="absolute bottom-5 left-5">
          <Button variant="ghost" className="justify-start gap-2 hover:bg-slate-700">
            <MdLogout /> Logout
          </Button>
          <p className="text-xs text-gray-400 mt-2">v1.0.0</p>
        </div>
      </div>
    </>
  );
};