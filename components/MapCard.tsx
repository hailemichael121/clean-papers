"use client";

import React from "react";

interface MapCardProps {
  title: string;
  src: string;
  description: string[];
}

const MapCard: React.FC<MapCardProps> = ({ title, src, description }) => {
  return (
    <div
      className="
        flex flex-col gap-4
        p-6 rounded-lg border border-gray-200 dark:border-gray-700
        shadow-lg hover:scale-[1.03] hover:shadow-2xl
        hover:brightness-105 transition-all duration-300
        animate-fadeIn w-full
      "
    >
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
        {title}
      </h3>

      <iframe
        src={src}
        width="100%"
        height="280"
        loading="lazy"
        allowFullScreen
        className="rounded-md shadow-sm border-none"
        style={{
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
        }}
        title={`${title} Location Map`}
      />

      <div className="flex flex-col gap-1 text-sm text-gray-600 dark:text-gray-400">
        {description.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    </div>
  );
};

export default function ModernMaps() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
        Find Us
      </h2>

      <div className="flex flex-col lg:flex-row gap-8">
        <MapCard
          title="Addis Ababa Branch"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15761.426076613501!2d38.72067273955079!3d9.031205399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2aff5be9f%3A0xf3c31acfb90e54e3!2sMerkato!5e0!3m2!1sen!2set!4v1754698004821!5m2!1sen!2set"
          description={[
            "Head Office & Main Warehouse",
            "Bole Sub City, Woreda 03, Near Edna Mall",
            "Full product range available",
            "Parking available",
          ]}
        />

        <MapCard
          title="Hawassa Branch"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15838.892981399573!2d38.47020530134927!3d7.04177513331813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17b14f005246e3cf%3A0xfb7eb98cc404744d!2sHawassa-Ethiopia!5e0!3m2!1sen!2set!4v1754698050765!5m2!1sen!2set"
          description={[
            "Regional Office & Distribution Center",
            "Tabor Sub City, Industrial Area",
            "Serving Southern Ethiopia",
            "Bulk orders & B2B services",
          ]}
        />
      </div>
    </div>
  );
}
