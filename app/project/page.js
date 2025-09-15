"use client";

import React from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "My personal portfolio built with Next.js and Tailwind CSS.",
    image: "image.png",
    link: "https://github.com/hasnaelamrous?tab=repositories",
  },
  {
    id: 2,
    title: "E-commerce App",
    description: "A small online shop project .",
    image: "image.png",
    link: "#",
  },
  {
    id: 3,
    title: "Todo App",
    description: "A simple todo app with local storage using React Hooks.",
    image: "image.png",
    link: "#",
  },
    {
    id: 4,
    title: "Portfolio Website",
    description: "My personal portfolio built with Next.js and Tailwind CSS.",
    image: "image1.png",
    link: "#",
  },
  {
    id: 5,
    title: "E-commerce App",
    description: "A small online shop project .",
    image: "/image1.png",
    link: "#",
  },
  {
    id: 6,
    title: "Todo App",
    description: "A simple todo app with local storage using React Hooks.",
    image: "image1.png",
    link: "#",
  },
];

const Project = () => {
  return (
    <section id="project" className="min-h-screen p-8 bg-gray-100  pt-24">
      <h2 className="text-3xl font-bold text-[#466eb6] mb-8 text-center">
        My Projects
      </h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2 text-[#466eb6]">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                className=" bg-[#fecdd3] px-4 py-2 text-[#466eb6] rounded hover:bg-[#98badf] transition-colors duration-300"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
