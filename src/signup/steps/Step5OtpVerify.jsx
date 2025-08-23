import React from "react";

export default function Step5OtpVerify({ formData, updateFormData, errors, handleVerifyOTP, handleSendOTP, isSubmitting }) {
  return (
    <div className="max-w-md mx-auto text-center">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold mb-2">Enter Verification Code</h2>
      <p className="text-gray-500 mb-4">Code sent via {formData.otpMethod}</p>

      <div className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          value={formData.otp || ""}
          onChange={(e) => updateFormData({ otp: e.target.value.replace(/\D/g, "") })}
          className="flex-1 border p-3 rounded-lg text-center tracking-widest"
          placeholder="6-digit code"
        />
        <button
          type="button"
          onClick={handleVerifyOTP}
          disabled={isSubmitting}
          className="px-4 py-2 bg-[#00a63e] text-white rounded-lg"
        >
          {isSubmitting ? "..." : "Verify"}
        </button>
      </div>

      {errors?.otp && <p className="text-red-500 text-sm">{errors.otp}</p>}

      <p className="text-sm text-gray-500 mt-2">
        Didn’t receive a code?{" "}
        <button type="button" onClick={handleSendOTP} className="text-[#00a63e] underline">
          Resend
        </button>
      </p>
    </div>
  );
}
