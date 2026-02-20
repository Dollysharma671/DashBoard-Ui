"use client";

import { Card, CardContent } from "../ui/card";
import { FaUsers, FaDollarSign, FaShoppingCart } from "react-icons/fa";

interface StatCardProps {
  title: string;
  value: string;
  
}

export const StatCard = ({ title, value }: StatCardProps) => {
  const icon =
    title === "Total Users" ? (
      <FaUsers className="text-white w-5 h-5" />
    ) : title === "Revenue" ? (
      <FaDollarSign className="text-white w-5 h-5" />
    ) : (
      <FaShoppingCart className="text-white w-5 h-5" />
    );

  const bgColor =
    title === "Total Users"
      ? "bg-blue-500"
      : title === "Revenue"
      ? "bg-green-500"
      : "bg-purple-500";

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <h4 className="text-gray-500 text-sm">{title}</h4>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${bgColor}`}>{icon}</div>
      </CardContent>
    </Card>
  );
};