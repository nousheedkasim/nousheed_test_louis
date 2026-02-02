const Sidebar = () => {
  return (
    <aside className="w-64 p-4 border-r">
      <ul>
        <li className="mb-2">
          <a href="/dashboard" className="hover:text-gray-400">Dashboard</a>
        </li>
        <li className="mb-2">
          <a href="/bookings" className="hover:text-gray-400">Bookings</a>
        </li>
        
      </ul>
    </aside>
  );
};

export default Sidebar;
