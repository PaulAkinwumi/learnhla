import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, X } from 'lucide-react';

const footerGroups = [
  {
    heading: 'Organisation',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'Programmes',
    links: [
      { label: 'Courses', to: '/courses' },
      { label: 'Faculty', to: '/about#faculty' },
    ],
  },
  {
    heading: 'Knowledge',
    links: [
      { label: 'Webinars', to: '/webinars' },
      { label: 'Insights', to: '/insights' },
      { label: 'Publications', to: '/publications' },
      { label: 'Resources', to: '/resources' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', to: '/privacy' },
    ],
  },
];

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/pages/Healthcare-Leadership-Academy/735478126563981?ref=hl&_rdc=1&_rdr',
    icon: Facebook,
  },
  { label: 'Twitter', href: 'https://twitter.com/HlaAfrica', icon: X },
  { label: 'Instagram', href: 'https://www.instagram.com/hlaafrica/', icon: Instagram },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/healthcare-leadership-academy/?trk=tyah&trkInfo=clickedVertical%3Acompany%2CclickedEntityId%3A10172450%2Cidx%3A1-1-1%2CtarId%3A1441973826181%2Ctas%3AHealthcare+Leadership+Academy',
    icon: Linkedin,
  },
];

export default function Footer() {
  return (
    <footer className="charcoal-scheme w-full py-16 px-margin-mobile md:px-margin-desktop grid grid-cols-12 gap-gutter bg-primary border-t border-primary-container mt-auto">
      <div className="col-span-12 md:col-span-4 mb-8 md:mb-0 flex flex-col justify-between">
        <div>
          <img
            src={`${import.meta.env.BASE_URL}HLA Official white logo.png`}
            alt="HLA Africa"
            className="h-14 w-auto mb-4"
          />
          <p className="font-body-sm text-body-sm text-on-primary opacity-80 max-w-sm">
            {"We're developing the next generation of healthcare leaders in Africa who excel in governance and the provision of quality services"}
          </p>
        </div>
        <div className="mt-8">
          <div className="font-body-sm text-body-sm text-on-primary opacity-60">
            © {new Date().getFullYear()} HLA Africa. All rights reserved.
          </div>
          <div className="mt-4 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-primary-fixed opacity-80 hover:opacity-100 hover:border-secondary hover:text-secondary transition-colors"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="col-span-12 md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {footerGroups.map((group) => (
          <div key={group.heading} className="flex flex-col space-y-4">
            <h4 className="font-label-bold text-label-bold text-on-primary opacity-50 uppercase tracking-wider mb-2">
              {group.heading}
            </h4>
            {group.links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="font-body-sm text-body-sm text-primary-fixed opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary rounded"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
