import React from "react";

interface CardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  className?: string;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, description, imageSrc, className = "", children }) => (
  <div className={`rounded-xl bg-white shadow-md p-6 ${className}`}>
    {imageSrc && (
      <img src={imageSrc} alt={title} className="w-full h-48 object-cover mb-4" />
    )}
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    {description && (
      <p className="text-gray-600 mb-4">{description}</p>
    )}
    {children}
  </div>
);
