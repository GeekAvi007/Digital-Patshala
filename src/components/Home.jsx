import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 add this
import { Menu, X } from "lucide-react";
import {
  DeviceTabletIcon,
  AcademicCapIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/20/solid";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
  { name: "About", path: "/about" },
];

const features = [
  {
    name: "School Program",
    description:
      "Structured classroom-based curriculum for students in schools. Includes interactive video lessons, teacher support, and printed materials.",
    icon: BuildingLibraryIcon,
  },
  {
    name: "Tablet Program",
    description:
      "Self-paced learning delivered through preloaded tablets. Ideal for rural areas and students without consistent internet access.",
    icon: DeviceTabletIcon,
  },
  {
    name: "Pendrive Program",
    description:
      "Digital courses on pendrives for computer-based learning. Perfect for offline access and exam preparation anytime, anywhere.",
    icon: AcademicCapIcon,
  },
];

export const Home = () => {
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate(); // 👈 add this

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigation = (item) => {
    setActive(item.name);
    setIsOpen(false);
    if (item.path !== "#") navigate(item.path); // prevent routing for "Contact" for now
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img alt="Logo" src="/logobgr.png" height={40} width={40} />
            <div className="text-2xl font-bold text-blue-600">
              Digital Patshala
            </div>
          </div>

          {/* Hamburger Button (Mobile) */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-black focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden lg:flex gap-6">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item)}
                className={`text-base font-medium px-4 py-2 transition-all duration-300 
                ${
                  active === item.name
                    ? "text-blue-600 shadow-md shadow-blue-300 bg-blue-100 rounded"
                    : "text-black hover:text-blue-500"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden px-6 pb-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item)}
                className={`text-base font-medium px-4 py-2 transition-all duration-300 w-full text-left
                ${
                  active === item.name
                    ? "text-blue-600 shadow-md shadow-blue-300 bg-blue-100 rounded"
                    : "text-black hover:text-blue-500"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="overflow-hidden bg-white pt-4 sm:pt-8 pb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">
            {/* Left Content */}
            <div className="lg:pt-4 lg:pr-8">
              <div className="lg:max-w-lg">
                <h2 className="text-base leading-7 font-semibold text-indigo-600">
                  Learn faster
                </h2>

                {/* Logo + Title */}
                <div className="mt-2 flex items-center gap-3 sm:gap-4">
                  <img alt="Logo" src="/logobgr.png" height={100} width={100} />
                  <p className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                    Digital Patshala
                  </p>
                </div>

                <p className="mt-6 text-lg leading-8 text-gray-700">
                  Digital Patshala brings quality education to students through
                  schools, tablets, and pendrives—anytime, anywhere.
                </p>

                {/* Features List */}
                <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                  {features.map((feature) => (
                    <div key={feature.name} className="relative pl-9">
                      <dt className="inline font-semibold text-gray-900">
                        <feature.icon
                          aria-hidden="true"
                          className="absolute top-1 left-1 h-5 w-5 text-indigo-600"
                        />
                        {feature.name}
                      </dt>{" "}
                      <dd className="inline">{feature.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center lg:justify-end">
              <img
                alt="Product screenshot"
                src="/IMG-20250731-WA0044.jpg"
                className="max-w-full h-auto rounded-xl shadow-xl ring-1 ring-gray-400/10"
              />
            </div>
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
    </>
  );
};
