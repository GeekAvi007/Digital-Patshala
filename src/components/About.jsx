import React from 'react'

const About = () => {
 return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6 flex flex-col gap-10 items-center justify-center">
      
      {/* About Section */}
      <div className="w-full max-w-4xl glassy-box p-6 md:p-10 text-center shadow-md rounded-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">About Us</h2>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          We are a team of passionate developers focused on building innovative solutions that solve real-world problems. Our mission is to empower individuals through technology, streamline processes, and promote sustainability through our digital products.
        </p>
      </div>

      {/* Contact Section */}
      <div className="w-full max-w-4xl glassy-box p-6 md:p-10 shadow-md rounded-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-gray-800">Contact Us</h2>
        <div className="text-gray-600 text-sm md:text-base space-y-2">
          <p><span className="font-semibold text-gray-700">Email:</span> contact@example.com</p>
          <p><span className="font-semibold text-gray-700">Phone:</span> +91 98765 43210</p>
          <p><span className="font-semibold text-gray-700">Address:</span> 2/12 H.I.G Housing Complex , Bidhannagar, Durgapur, India</p>
          <p><span className="font-semibold text-gray-700">Support Hours:</span> Mon - Fri, 10:00 AM - 6:00 PM</p>
        </div>
      </div>
      <footer className="bg-white shadow-inner border-t border-gray-200 mt-10">
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
            <p>
              &copy; {new Date().getFullYear()} Digital Patshala. All rights
              reserved.
            </p>
            <div className="flex space-x-4 mt-2 sm:mt-0">
              <a href="#" className="hover:text-blue-500 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-500 transition">
                Terms
              </a>
              <a href="/About" className="hover:text-blue-500 transition">
                Contact
              </a>
            </div>
          </div>
        </footer>
    </div>
  );
}

export default About