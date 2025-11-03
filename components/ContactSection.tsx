import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="px-[10%] py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Contact</h2>
      
      <form action="#" className="max-w-xl mx-auto flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Nama" 
          required 
          // Menggunakan dark-blue-light untuk input fields
          className="p-3 rounded-lg border-none bg-dark-blue-light text-white"
        />
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="p-3 rounded-lg border-none bg-dark-blue-light text-white"
        />
        <textarea 
          cols={30} 
          rows={6} 
          placeholder="Pesan"
          className="p-3 rounded-lg border-none bg-dark-blue-light text-white"
        ></textarea>
        <input 
          type="submit" 
          value="Kirim" 
          // Menggunakan primary-green untuk button
          className="cursor-pointer py-2 px-4 bg-primary-green text-dark-blue font-bold rounded-lg hover:bg-emerald-400 transition-colors"
        />
      </form>
    </section>
  );
}