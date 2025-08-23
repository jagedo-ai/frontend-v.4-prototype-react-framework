import React from "react";

export default function Step2Email({ formData, updateFormData, errors }) {
  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-4">Enter Your Email</h2>

      <input
        type="email"
        placeholder="Enter your email"
        value={formData.email || ""}
        onChange={(e) => updateFormData({ email: e.target.value })}
        className="w-full border p-3 rounded-lg"
      />
      {errors?.email && <p className="text-red-500 text-sm">{errors.email}</p>}

      <p className="mt-4 text-xs text-gray-500">
        By proceeding, you consent to receive communications from JaGedo.
      </p>
    </div>
  );
}
