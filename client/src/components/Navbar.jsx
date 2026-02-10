import { useEffect, useState } from "react";
import { getProfile } from "../api/userApi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
 const [user, setUser] = useState(null);
 const [open, setOpen] = useState(false);
 const navigate = useNavigate();

 useEffect(() => {
   fetchUser();
 }, []);

 const fetchUser = async () => {
   try {
     const { data } = await getProfile();
     setUser(data);
   } catch {
     localStorage.removeItem("token");
     navigate("/login");
   }
 };

 const logout = () => {
   localStorage.removeItem("token");
   navigate("/login");
 };

 return (
   <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow">
     <h1
       className="text-xl font-bold cursor-pointer"
       onClick={() => navigate("/dashboard")}
     >
       TaskFlow
     </h1>

     {user && (
       <div className="relative">
         <div
           onClick={() => setOpen(!open)}
           className="cursor-pointer bg-indigo-600 w-10 h-10 flex items-center justify-center rounded-full font-bold"
         >
           {user.name.charAt(0).toUpperCase()}
         </div>

         {open && (
           <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg">
             <div className="p-3 border-b">
               <p className="font-semibold">{user.name}</p>
               <p className="text-sm text-gray-500">{user.email}</p>
             </div>

             <button
               onClick={logout}
               className="w-full text-left px-4 py-2 hover:bg-gray-100"
             >
               Logout
             </button>
           </div>
         )}
       </div>
     )}
   </nav>
 );
};

export default Navbar;
