"use client"; // Ensure this is a client component to allow interactivity

import { useRouter } from "next/navigation";


const Header = () => {
  const router = useRouter();
 
    
    
  

const handleLogout = async () => {
  const token = localStorage.getItem("auth_token"); // check token
  await fetch("http://localhost:8010/api/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  localStorage.removeItem("auth_token");
  router.push("/login");
};


  return (
    <header className="p-2 flex justify-between items-center border-b">
      <h1 className="text-xl">My Dashboard</h1>
      <div className="flex items-center space-x-4">
        {/* User Profile */}
        <div className="text-sm">
          <span className="mr-2">User Name</span>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout} // Now the logic is inside the Header component
          className="bg-red-500 px-2 py-1 rounded text-white hover:bg-red-400"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
