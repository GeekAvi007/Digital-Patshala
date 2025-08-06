import React from "react";

export default function Courses() {
  // Course Images: WA0019 to WA0024
  const dummyCourses = [
    { title: "NEET 45 Days CRASH COURSE", price: "₹999", rating: "⭐⭐⭐⭐", image: "/IMG-20250731-WA0019.jpg" },
    { title: "NEET Crash Course", price: "₹1299", rating: "⭐⭐⭐⭐⭐", image: "/IMG-20250731-WA0020.jpg" },
    { title: "IIT JEE 45 Days Crash Course", price: "₹1599", rating: "⭐⭐⭐", image: "/IMG-20250731-WA0021.jpg" },
    { title: "IIT JEE Crash Course", price: "₹1199", rating: "⭐⭐⭐⭐", image: "/IMG-20250731-WA0022.jpg" },
    // { title: "Backend Bootcamp", price: "₹1099", rating: "⭐⭐⭐", image: "/IMG-20250731-WA0023.jpg" },
    // { title: "JavaScript Deep Dive", price: "₹899", rating: "⭐⭐⭐⭐", image: "/IMG-20250731-WA0024.jpg" },
  ];

  // Study Materials: WA0025 to WA0046
  const dummyMaterials = Array.from({ length: 22 }, (_, i) => {
    const number = String(25 + i).padStart(4, "0"); // "0025" to "0046"
    return {
      title: `Study Material ${i + 1}`,
      price: `₹${499 + i * 50}`,
      rating: "⭐⭐⭐".repeat(((i % 5) + 3) % 5).slice(0, 5),
      image: `/IMG-20250731-WA00${number}.jpg`,
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6 flex flex-col items-center">
      {/* Courses Section */}
      <section className="w-full max-w-6xl mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {dummyCourses.map((course, index) => (
            <div
              key={index}
              className="bg-white/30 backdrop-blur-md rounded-xl p-4 shadow-md transition-transform duration-300 hover:-translate-y-2"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-600">
                Price: <span className="font-semibold">{course.price}</span>
              </p>
              <p className="text-sm text-gray-600">Rating: {course.rating}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Study Materials Section */}
{/* <section className="w-full max-w-6xl">
  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">Study Materials</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {Array.from({ length: 22 }, (_, i) => {
      const index = i + 25; // starts from 25
      const filename = `/IMG-20250731-WA00${index < 10 ? `0${index}` : index}.jpg`;
      return (
        <div
          key={index}
          className="bg-white/30 backdrop-blur-md rounded-xl p-4 shadow-md transition-transform duration-300 hover:-translate-y-2"
        >
          <div className="w-full h-40 bg-gray-100 rounded-lg mb-4 overflow-hidden">
            <img
              src={filename}
              alt={`Material ${index}`}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Study Material {index}</h3>
          <p className="text-sm text-gray-600">Price: <span className="font-semibold">₹{499 + i * 50}</span></p>
          <p className="text-sm text-gray-600">Rating: {"⭐".repeat(3 + (i % 3))}</p>
        </div>
      );
    })}
  </div>
</section> */}

      <footer className="bg-white shadow-inner border-t border-gray-200 mt-10 w-full">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Digital Pathshala. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-blue-500 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              Terms
            </a>
            <a href="/about" className="hover:text-blue-500 transition">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
