import React from "react";

export default function ServicesSection() {
  const services = ["Web Development", "Desktop Apps", "UI/UX Design"];

  return (
    <section id="services" className="px-[10%] py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Services</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {services.map((service) => (
          // Menggunakan dark-blue-light untuk background elemen services
          <div key={service} className="bg-dark-blue-light p-6 rounded-lg text-center font-semibold text-lg">
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}