import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("taskvault"));
    if (storedData?.logindetails) {
      setUser(storedData.logindetails);
    }

    const data = storedData || {};
    data.lastPath = "/profile";
    localStorage.setItem("taskvault", JSON.stringify(data));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("taskvault");
    navigate("/login");
  };
  if (!user) return <p>Loading user data...</p>;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8 w-full max-w-md mx-auto text-center">
        <img
          src={user.photo}
          alt={user.name}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto border-2 border-purple-500"
        />
        <h2 className="text-xl sm:text-2xl font-bold mt-4 break-words">{user.name}</h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base break-all">{user.emailid}</p>

        <div className="mt-6 space-y-3">
          <button
            onClick={() => {
              const lastPath = "/dashboard";
              const data = JSON.parse(localStorage.getItem("taskvault")) || {};
              data.lastPath = lastPath;
              localStorage.setItem("taskvault", JSON.stringify(data));
              navigate("/dashboard");
            }}
            className="w-full cursor-pointer bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded font-semibold transition-colors"
          >
            Back to Dashboard
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full cursor-pointer bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
export default Profile;
