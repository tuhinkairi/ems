import AuthLayout from "../layouts/AuthLayout";

const Login = () => {
  return (
    <AuthLayout>
      <h2 className="text-xl font-semibold mb-1">Author Login</h2>
      <p className="text-sm text-gray-500 mb-8">Sign in to access your account</p>

      <div className="flex flex-col gap-5">
        <input className="border rounded-lg px-4 py-2" placeholder="Enter E-Mail" />
        <input className="border rounded-lg px-4 py-2" placeholder="Enter Password" type="password" />
      </div>

      <div className="flex justify-between mt-3 text-sm">
        <label className="flex gap-2 items-center">
          <input type="checkbox" /> Remember Me
        </label>
        <a className="text-blue-600 cursor-pointer">Forgot Password?</a>
      </div>

      <button className="bg-blue-500 text-white w-full py-2 rounded-xl mt-6">Login</button>
      <button className="border border-blue-500 text-blue-500 w-full py-2 rounded-xl mt-3">
        Create a new account
      </button>

      <div className="bg-red-50 text-xs text-gray-600 mt-5 p-3 rounded-lg border border-red-200">
        <span className="text-red-600 font-semibold">Note:</span> Once an author account is created, 
        the author can monitor the status of articles, review process and submission.
      </div>
    </AuthLayout>
  );
};

export default Login;
