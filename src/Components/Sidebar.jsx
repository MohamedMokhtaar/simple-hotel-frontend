import { NavLink } from 'react-router-dom';
import {
  FaHotel,
  FaUsers,
  FaSignOutAlt,
  FaSignInAlt,
  FaClipboardList,
  FaHome,
} from 'react-icons/fa';

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `sidebar-link block p-2 rounded flex items-center gap-2 transition-colors ${
      isActive ? 'bg-blue-700 font-semibold' : 'hover:bg-blue-700'
    }`;

  return (
    <aside className="sidebar w-64 h-screen bg-blue-900 text-white flex flex-col">
      <div className="p-4 text-2xl font-bold border-b border-blue-700">Hotel Admin</div>
      <nav className="flex-1 p-4 space-y-3">
        <NavLink to="/" className={linkClass}>
          <FaHome /> Dashboard
        </NavLink>
        <NavLink to="/booking" className={linkClass}>
          <FaClipboardList /> Booking
        </NavLink>
        <NavLink to="/employees" className={linkClass}>
          <FaClipboardList /> Employee
        </NavLink>
        <NavLink to="/rooms" className={linkClass}>
          <FaHotel /> Rooms
        </NavLink>
        <NavLink to="/customers" className={linkClass}>
          <FaUsers /> Customers
        </NavLink>
        <NavLink to="/login" className={linkClass}>
          <FaSignInAlt /> Login
        </NavLink>
        <NavLink to="/logout" className={linkClass}>
          <FaSignOutAlt /> Logout
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
