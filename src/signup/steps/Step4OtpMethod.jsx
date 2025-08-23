import React from "react";

export default function Step4OtpMethod({ formData, updateFormData, errors }) {
  return (
    <div className="max-w-md mx-auto text-center">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold mb-4">Choose OTP Delivery</h2>

      <div className="flex flex-col gap-3">
        <label className={`border p-3 rounded-lg cursor-pointer ${formData.otpMethod === "email" ? "border-[#00a63e]" : "border-gray-300"}`}>
          <input
            type="radio"
            name="otpMethod"
            value="email"
            checked={formData.otpMethod === "email"}
            onChange={() => updateFormData({ otpMethod: "email" })}
            className="hidden"
          />
          Email
        </label>
        <label className={`border p-3 rounded-lg cursor-pointer ${formData.otpMethod === "phone" ? "border-[#00a63e]" : "border-gray-300"}`}>
          <input
            type="radio"
            name="otpMethod"
            value="phone"
            checked={formData.otpMethod === "phone"}
            onChange={() => updateFormData({ otpMethod: "phone" })}
            className="hidden"
          />
          Phone
        </label>
      </div>
      {errors?.otpMethod && <p className="text-red-500 text-sm mt-2">{errors.otpMethod}</p>}
    </div>
  );
}
