import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Courses', to: '/courses' },
  { label: 'Webinars', to: '/webinars' },
  { label: 'Insights', to: '/insights' },
  { label: 'Publications', to: '/publications' },
  { label: 'Resources', to: '/resources' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 flex items-center px-margin-mobile md:px-margin-desktop h-20 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant">
      <Link to="/" className="flex items-center shrink-0">
        <img
          src={`${import.meta.env.BASE_URL}alogo500.png`}
          alt="HLA Africa"
          className="h-12 w-auto dark:hidden"
        />
        <img
          src={`${import.meta.env.BASE_URL}hla white logo.png`}
          alt="HLA Africa"
          className="h-12 w-auto hidden dark:block"
        />
      </Link>
      <ul className="hidden md:flex items-center gap-4 lg:gap-6 ml-12 lg:ml-16 xl:ml-20">
        {navLinks.map((link) => (
          <li key={link.label}>
            <NavLink
              to={link.to}
                className={({ isActive }) =>
                  isActive
                    ? 'text-secondary font-bold border-b-2 border-secondary pb-1 font-body-md text-[11px] lg:text-body-md whitespace-nowrap'
                    : 'text-on-surface-variant font-body-md text-[11px] lg:text-body-md whitespace-nowrap'
                }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4 ml-auto pl-6 lg:pl-10">
        <Link
          to="/services#intake-form"
          className="hidden md:inline-flex font-label-bold text-label-bold text-primary px-5 py-2.5 border border-primary rounded"
        >
          Enterprise Inquiries
        </Link>
        <Link
          to="/courses"
          className="font-label-bold text-label-bold bg-primary text-white px-6 py-2.5 rounded inline-flex items-center justify-center"
        >
          Explore Courses
        </Link>
        <button
          className="md:hidden text-primary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="absolute top-20 left-0 w-full bg-surface-container-lowest border-b border-outline-variant md:hidden">
          <ul className="flex flex-col px-margin-mobile py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? 'block text-secondary font-bold font-body-md text-body-md'
                      : 'block text-on-surface-variant font-body-md text-body-md'
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to="/services#intake-form"
                onClick={() => setOpen(false)}
                className="block text-center font-label-bold text-label-bold text-primary px-5 py-2.5 border border-primary rounded w-full"
              >
                Enterprise Inquiries
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
