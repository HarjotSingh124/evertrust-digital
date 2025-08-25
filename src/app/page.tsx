
// "use client";
// import React from "react";

// export default function Home() {
//   return (
//     <div className="bg-[#0a0a0a] text-white min-h-screen scroll-smooth">
//       {/* Navbar */}
//       <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800">
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//           <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
//             AgencyName
//           </h1>
//           <ul className="hidden md:flex space-x-8 text-gray-300">
//             <li>
//               <a href="#home" className="hover:text-white cursor-pointer">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a href="#about" className="hover:text-white cursor-pointer">
//                 About
//               </a>
//             </li>
//             <li>
//               <a href="#services" className="hover:text-white cursor-pointer">
//                 Services
//               </a>
//             </li>
//             <li>
//               <a href="#contact" className="hover:text-white cursor-pointer">
//                 Contact
//               </a>
//             </li>
//           </ul>
//           <a
//             href="#contact"
//             className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-sm font-medium shadow-lg"
//           >
//             Get Started
//           </a>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="flex flex-col items-center justify-center text-center px-6 pt-40 pb-32"
//       >
//         <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
//           We Help Businesses Grow with <br />
//           <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent animate-text">
//             Modern Marketing
//           </span>
//         </h2>
//         <p className="text-gray-400 max-w-2xl mb-8">
//           From social media to paid ads, we deliver measurable results that help
//           your business scale and thrive.
//         </p>
//         <div className="flex space-x-4">
//           <a
//             href="#contact"
//             className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 font-medium shadow-lg"
//           >
//             Book Free Strategy Call
//           </a>
//           <a
//             href="#services"
//             className="px-6 py-3 rounded-xl border border-gray-600 text-gray-300 hover:text-white hover:border-white"
//           >
//             Our Services
//           </a>
//         </div>
//       </section>

//       {/* About Section */}
//       <section
//         id="about"
//         className="px-6 py-24 max-w-7xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center"
//       >
//         <div>
//           <h3 className="text-3xl font-bold mb-6">Who We Are</h3>
//           <p className="text-gray-400 leading-relaxed">
//             We are a team of developers and marketers with a passion for helping
//             businesses thrive in the digital age. With expertise in both
//             strategy and execution, we bridge the gap between creativity and
//             technology.
//           </p>
//         </div>
//         <div className="rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-400/20 h-64"></div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="px-6 py-24 max-w-7xl mx-auto text-center">
//         <h3 className="text-3xl font-bold mb-12">Our Services</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition">
//             <h4 className="text-xl font-semibold mb-3">
//               📱 Social Media Marketing
//             </h4>
//             <p className="text-gray-400 text-sm">
//               Content, strategy & growth across all major platforms.
//             </p>
//           </div>
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition">
//             <h4 className="text-xl font-semibold mb-3">🎯 Paid Advertising</h4>
//             <p className="text-gray-400 text-sm">
//               Facebook, Instagram, and Google ads that convert.
//             </p>
//           </div>
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-orange-400 hover:shadow-[0_0_20px_rgba(251,146,60,0.5)] transition">
//             <h4 className="text-xl font-semibold mb-3">✍️ Branding & Design</h4>
//             <p className="text-gray-400 text-sm">
//               Logos, creatives, campaigns, and everything visual.
//             </p>
//           </div>
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition">
//             <h4 className="text-xl font-semibold mb-3">📈 SEO & Analytics</h4>
//             <p className="text-gray-400 text-sm">
//               Rank higher and make data-driven decisions.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Case Studies Section */}
//       <section
//         id="case-studies"
//         className="px-6 py-24 max-w-7xl mx-auto text-center"
//       >
//         <h3 className="text-3xl font-bold mb-12">Case Studies</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-pink-500 transition">
//             <h4 className="text-xl font-semibold mb-3">E-commerce Brand</h4>
//             <p className="text-gray-400 text-sm">
//               Increased sales by 200% through targeted social media campaigns.
//             </p>
//           </div>
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 transition">
//             <h4 className="text-xl font-semibold mb-3">Local Gym</h4>
//             <p className="text-gray-400 text-sm">
//               Generated 150+ new sign-ups using geo-targeted ads.
//             </p>
//           </div>
//           <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-orange-400 transition">
//             <h4 className="text-xl font-semibold mb-3">Startup SaaS</h4>
//             <p className="text-gray-400 text-sm">
//               Improved lead generation by 3x with optimized funnels.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section
//         id="contact"
//         className="px-6 py-24 max-w-4xl mx-auto text-center"
//       >
//         <h3 className="text-3xl font-bold mb-6">Let’s Work Together</h3>
//         <p className="text-gray-400 mb-12">
//           Have a project in mind? Fill out the form below and we’ll get back to
//           you.
//         </p>
//         <form
//   action="https://formspree.io/f/xldweeyj"
//   method="POST"
//   className="space-y-4"
// >
//   <input
//     type="text"
//     name="name"
//     placeholder="Your Name"
//     className="w-full p-3 rounded-md bg-gray-800 text-white"
//     required
//   />
//   <input
//     type="email"
//     name="email"
//     placeholder="Your Email"
//     className="w-full p-3 rounded-md bg-gray-800 text-white"
//     required
//   />
//   <textarea
//     name="message"
//     placeholder="Your Message"
//     rows={5}
//     className="w-full p-3 rounded-md bg-gray-800 text-white"
//     required
//   />
//   <button
//     type="submit"
//     className="bg-blue-600 px-6 py-3 rounded-md hover:bg-blue-700 transition"
//   >
//     Send Message
//   </button>
// </form>

//       </section>

//       {/* Footer */}
//       <footer className="border-t border-gray-800 py-6 mt-20">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
//           <p className="text-gray-400 text-sm">
//             © 2025 AgencyName. All rights reserved.
//           </p>
//           <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400">
//             <a href="#" className="hover:text-white">
//               Instagram
//             </a>
//             <a href="#" className="hover:text-white">
//               LinkedIn
//             </a>
//             <a href="#" className="hover:text-white">
//               Email
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";


export default function Home() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo.png"   // from your public folder
            alt="Evertrust Digital Logo"
            width={120}
            height={120}
            priority
          />
        </Link>
     
          </div>

          <ul className="hidden md:flex space-x-8 text-gray-300">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>

          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-sm font-medium shadow-lg"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}

      <section
        id="home"
        className="flex flex-col items-center justify-center text-center px-6 pt-20 pb-32"
      >
        <Image src="/logo.png" alt="Evertrust Digital" width={100} height={100} className="mb-6" />
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
          We Build <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">Digital Trust</span> <br />
          For Businesses That Want To Scale
        </h2>
        <p className="text-gray-400 max-w-2xl mb-8">
          From social media to paid ads, we deliver measurable results that help
          your business grow and thrive in the digital era.
        </p>
        <div className="flex space-x-4">
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 font-medium shadow-lg"
          >
            Book Free Strategy Call
          </a>
          <a
            href="#services"
            className="px-6 py-3 rounded-xl border border-gray-600 text-gray-300 hover:text-white hover:border-white"
          >
            Our Services
          </a>
        </div>
      </section>

                  <section
      className="relative h-[80vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: "url('/image2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-24 max-w-7xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-6">Who We Are</h3>
          <p className="text-gray-400 leading-relaxed">
            At <span className="text-white font-semibold">Evertrust Digital</span>, we’re a team of developers, strategists, and marketers passionate about helping businesses thrive in the digital age. 
            We combine creativity with technology to deliver trust-driven growth.
          </p>
        </div>
        <div>

          <Image
            src="/people.jpg"   // from your public folder
            alt="Evertrust Digital Logo"
            width={600}
            height={600}
            priority
          />
        </div>
      </section>



      {/* Services Section */}
      <section id="services" className="px-6 py-24 max-w-7xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-12">Our Services</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition">
            <h4 className="text-xl font-semibold mb-3">📱 Social Media Marketing</h4>
            <p className="text-gray-400 text-sm">Content, strategy & growth across all major platforms.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition">
            <h4 className="text-xl font-semibold mb-3">🎯 Paid Advertising</h4>
            <p className="text-gray-400 text-sm">Facebook, Instagram, and Google ads that convert.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-orange-400 hover:shadow-[0_0_20px_rgba(251,146,60,0.5)] transition">
            <h4 className="text-xl font-semibold mb-3">✍️ Branding & Design</h4>
            <p className="text-gray-400 text-sm">Logos, creatives, campaigns, and everything visual.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition">
            <h4 className="text-xl font-semibold mb-3">📈 SEO & Analytics</h4>
            <p className="text-gray-400 text-sm">Rank higher and make data-driven decisions.</p>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="px-6 py-24 max-w-7xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-12">Case Studies</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-pink-500 transition">
            <h4 className="text-xl font-semibold mb-3">E-commerce Brand</h4>
            <p className="text-gray-400 text-sm">Increased sales by 200% through targeted social media campaigns.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-purple-500 transition">
            <h4 className="text-xl font-semibold mb-3">Local Gym</h4>
            <p className="text-gray-400 text-sm">Generated 150+ new sign-ups using geo-targeted ads.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111] border border-gray-800 hover:border-orange-400 transition">
            <h4 className="text-xl font-semibold mb-3">Startup SaaS</h4>
            <p className="text-gray-400 text-sm">Improved lead generation by 3x with optimized funnels.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Let’s Work Together</h3>
        <p className="text-gray-400 mb-12">
          Have a project in mind? Fill out the form below and we’ll get back to you.
        </p>
        <form
          action="https://formspree.io/f/xldweeyj"
          method="POST"
          className="space-y-4"
        >
          <input type="text" name="name" placeholder="Your Name" className="w-full p-3 rounded-md bg-[#111] border border-gray-700 text-white focus:border-purple-500 outline-none" required />
          <input type="email" name="email" placeholder="Your Email" className="w-full p-3 rounded-md bg-[#111] border border-gray-700 text-white focus:border-purple-500 outline-none" required />
          <textarea name="message" placeholder="Your Message" rows={5} className="w-full p-3 rounded-md bg-[#111] border border-gray-700 text-white focus:border-purple-500 outline-none" required />
          <button type="submit" className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 font-medium shadow-lg hover:opacity-90 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
          <p className="text-gray-400 text-sm">© 2025 Evertrust Digital. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="mailto:contact@evertrustdigital.com" className="hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}