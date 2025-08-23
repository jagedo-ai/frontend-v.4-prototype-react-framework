import React, { useState } from "react";

export default function Step8IndividualSecurity({ formData, updateFormData, errors }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-6">Security</h2>

      <div className="grid gap-4">
        <div>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={formData.password || ""}
            onChange={(e) => updateFormData({ password: e.target.value })}
            className="w-full border p-3 rounded-lg"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-sm text-gray-600 mt-1"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <div>
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={formData.confirmPassword || ""}
            onChange={(e) => updateFormData({ confirmPassword: e.target.value })}
            className="w-full border p-3 rounded-lg"
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="text-sm text-gray-600 mt-1"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <input
          type="checkbox"
          checked={formData.agreeToTerms || false}
          onChange={(e) => updateFormData({ agreeToTerms: e.target.checked })}
        />
        <p className="text-sm text-gray-700">
          I agree to the Terms Of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
