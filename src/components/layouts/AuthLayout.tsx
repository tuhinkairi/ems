import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-white">
      
      {/* LEFT PANEL */}
      <div className="w-1/2 bg-gradient-to-br from-blue-500 to-indigo-400 text-white flex flex-col justify-center px-20">
        <h3 className="text-lg mb-2">Welcome to</h3>
        <h1 className="text-4xl font-semibold leading-snug">
          International Journal of Innovative Research in Engineering
        </h1>
        <p className="mt-3 text-sm opacity-80">Editorial Management System</p>

        <div className="mt-8 bg-white/20 p-4 rounded-xl w-fit">
          {/* Replace with <img /> if needed */}
          {/* <div className="h-52 bg-white rounded-md shadow-md" /> */}
          <img src="/Journal_IJIRE.png" className="h-56" alt="Journal_IJIRE.png" />
        </div>

        <a className="mt-6 text-sm underline cursor-pointer">
          Click for more information About the journal
        </a>
      </div>

      {/* RIGHT CONTENT (DYNAMIC CHILD RENDER) */}
      <div className="w-1/2 flex justify-center items-center">
        <div className="bg-white shadow-xl rounded-2xl w-[70%] p-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
