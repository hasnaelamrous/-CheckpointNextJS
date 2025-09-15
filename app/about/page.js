export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center p-10 bg-white pt-24"
    >
      
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src="undraw.png" 
          alt="About me"
          className="max-w-full h-auto rounded-lg"
        />
      </div>

    
      <div className="md:w-1/2 md:pl-10 text-center md:text-left">
        <h2 className="text-3xl font-bold text-[#466eb6] mb-4">About Me</h2>
        <p className="text-gray-700 mb-4">
          Hello! I’m <span className="font-semibold">Hasna</span>, a passionate web developer.
          I specialize in creating modern, responsive websites using React, Next.js, and Tailwind CSS.
        </p>
        <p className="text-gray-700">
          I enjoy solving problems with clean, efficient code and turning ideas into beautiful,
          user-friendly interfaces. My goal is to build websites that not only look great but also
          provide a seamless user experience.
        </p>
      </div>
    </section>
  );
}
