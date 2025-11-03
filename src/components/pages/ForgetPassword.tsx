import AuthLayout from "../layouts/AuthLayout";

const ForgotPassword = () => {
  return (
    <AuthLayout>
      <button className="text-sm mb-3">← Back</button>
      <h2 className="text-xl font-semibold mb-1">Forgot Password</h2>
      <p className="text-sm text-gray-500 mb-8">Sign in to access your account</p>

      <input className="border rounded-lg px-4 py-2 w-full" placeholder="Enter E-Mail" />

      <button className="bg-blue-500 text-white w-full py-2 rounded-xl mt-6">
        Send Password Reset Link
      </button>
    </AuthLayout>
  );
};

export default ForgotPassword;
