import React from "react";

export default function Step6PersonalInfo({ formData, updateFormData, errors }) {
  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-6">Personal Information</h2>

      <div className="grid gap-4">
        <input
          type="text"
          placeholder="First Name"
          value={formData.firstName || ""}
          onChange={(e) => updateFormData({ firstName: e.target.value })}
          className="border p-3 rounded-lg"
        />
        {errors?.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}

        <input
          type="text"
          placeholder="Last Name"
          value={formData.lastName || ""}
          onChange={(e) => updateFormData({ lastName: e.target.value })}
          className="border p-3 rounded-lg"
        />
        {errors?.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}

        <select
          value={formData.gender || ""}
          onChange={(e) => updateFormData({ gender: e.target.value })}
          className="border p-3 rounded-lg"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors?.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
      </div>
    </div>
  );
}
