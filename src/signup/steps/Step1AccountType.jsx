import React from "react";

export default function Step1AccountType({ formData, updateFormData }) {
  return (
    <div className="text-center w-full">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h1 className="text-2xl font-bold mb-4">Customer Sign Up</h1>
      <p className="mb-4 font-medium">Select Account Type</p>

      <div className="flex gap-4 justify-center">
        <button
          type="button"
          className={`px-6 py-2 rounded-lg w-40 font-medium ${
            formData.accountType === "INDIVIDUAL"
              ? "bg-[#00007a] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => updateFormData({ accountType: "INDIVIDUAL" })}
        >
          Individual
        </button>
        <button
          type="button"
          className={`px-6 py-2 rounded-lg w-40 font-medium ${
            formData.accountType === "ORGANIZATION"
              ? "bg-[#00007a] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => updateFormData({ accountType: "ORGANIZATION" })}
        >
          Organization
        </button>
      </div>

      <div className="mt-4 text-gray-600 text-sm">
        {formData.accountType === "INDIVIDUAL" && (
          <p>For individuals seeking services for personal projects.</p>
        )}
        {formData.accountType === "ORGANIZATION" && (
          <p>For businesses, corporations, or institutions registering.</p>
        )}
      </div>
    </div>
  );
}
