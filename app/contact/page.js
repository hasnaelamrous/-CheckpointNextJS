"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="min-h-screen p-8 bg-white flex flex-col items-center justify-center"
    >
      <h2 className="text-3xl font-bold text-[#466eb6] mb-6">Contact Me</h2>
      <form className="w-full max-w-md bg-gray-100 p-6 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Name"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
        />
        <textarea
          placeholder="Message"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          rows={4}
        />
        <button className="bg-[#fecdd3] text-[#466eb6] px-6 py-2 rounded hover:bg-[#98badf] transition-colors duration-300">
          Send Message
        </button>
      </form>
    </section>
  );
}
