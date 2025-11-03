import AuthLayout from "../layouts/AuthLayout";

const Register = () => {
  return (
    <AuthLayout>
      <h2 className="text-xl font-semibold mb-1">Author Registration</h2>
      <p className="text-sm text-gray-500 mb-8">Register to access your account</p>

      <div className="flex flex-col gap-4">
        <input className="border rounded-lg px-4 py-2" placeholder="Enter Name" />
        <input className="border rounded-lg px-4 py-2" placeholder="Enter E-Mail" />
        <input className="border rounded-lg px-4 py-2" placeholder="Enter Mobile No" />
        <input className="border rounded-lg px-4 py-2" placeholder="Enter Password" type="password" />
        <input className="border rounded-lg px-4 py-2" placeholder="Confirm Password" type="password" />
      </div>

      <label className="flex gap-2 items-center text-sm my-3">
        <input type="checkbox" /> Make sure entered details are valid for notifications
      </label>

      <button className="bg-blue-500 text-white w-full py-2 rounded-xl mt-2">Create New Account</button>
      <button className="border border-blue-500 text-blue-500 w-full py-2 rounded-xl mt-3">
        Login
      </button>
    </AuthLayout>
  );
};

export default Register;
