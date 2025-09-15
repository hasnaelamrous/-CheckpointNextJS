"use client";

import Image from "next/image";





function Header() {
  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Project", id: "project" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
       
        <div className="flex items-center">
          <Image src="/logo.png"  alt="Logo" width={40} height={40} />
          <span className="ml-2 text-2xl font-bold text-[#466eb6]">Portfolio</span>
        </div>

       
        <div className="flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`${link.id}`}
              className="text-[#466eb6] hover:text-[#86b1f2] font-medium text-lg"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}


export default Header;

