import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Users' },
    { to: '/products', label: 'Products' },
    { to: '/cart', label: 'Cart' },
  ];

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-8">
        <span className="text-xl font-bold tracking-wide">🛒 CartApp</span>
        <div className="flex gap-4">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1 rounded-md font-medium transition ${
                pathname === link.to
                  ? 'bg-white text-indigo-600'
                  : 'hover:bg-indigo-500'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
