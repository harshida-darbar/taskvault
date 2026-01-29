import React, { useEffect } from "react";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { app } from "../firebase";
import { useNavigate } from "react-router-dom";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("taskvault"));
    const lastPath = storedData?.lastPath || "/dashboard";
    if (storedData?.logindetails) {
      navigate(lastPath);
    }
  }, [navigate]);

  const signUpWithGoogle = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;

        const loginData = {
          logindetails: {
            emailid: user.email,
            password: null,
            name: user.displayName,
            photo: user.photoURL,
          },
          lastPath: "/dashboard", 
        };

        localStorage.setItem("taskvault", JSON.stringify(loginData));
        console.log("Login saved to localStorage:", loginData);
        navigate("/dashboard");
      })
      .catch((error) => {
        console.error("Login Error:", error);
      });
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white text-center w-full max-w-md mx-auto rounded-lg shadow-lg p-8">
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
            TaskVault
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">Your personal task companion</p>

          <button
            onClick={signUpWithGoogle}
            className="w-full bg-white shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200 flex items-center justify-center gap-3 py-3 px-4 rounded-lg cursor-pointer outline-none"
          >
            <FcGoogle size={24} />
            <span className="text-gray-700 font-medium">Continue With Google</span>
          </button>
          
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
export default Login;
