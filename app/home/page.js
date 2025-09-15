
 function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between p-10 bg-gray-50 pt-24"
    >
      
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold text-[#466eb6] mb-4">
          Welcome to My Portfolio
        </h1>
        <p className="text-gray-600 mb-6">
          I’m a web developer passionate about building modern, responsive, and
          user-friendly applications with React, Next.js, and Tailwind CSS.
        </p>
        <a
          href="#project"
          className="bg-[#fecdd3] text-[#466eb6] px-6 py-2 rounded hover:bg-[#86b1f2] transition"
        >
          View Projects
        </a>
      </div>

     
      <div className="md:w-1/2 flex justify-center">
        <img
          src="Graphique.png" 
          alt="Portfolio illustration"
         width={400} height={450}
        />
      </div>
    </section>
  );
}
export default Home