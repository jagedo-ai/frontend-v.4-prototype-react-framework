import React from "react";

export default function Step8OrganizationLocation({ formData, updateFormData, errors }) {
  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-6">Organization Location</h2>

      <div className="grid gap-4">
        <input
          type="text"
          placeholder="Country"
          value={formData.country || ""}
          onChange={(e) => updateFormData({ country: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="text"
          placeholder="County"
          value={formData.county || ""}
          onChange={(e) => updateFormData({ county: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="text"
          placeholder="Sub-county"
          value={formData.subCounty || ""}
          onChange={(e) => updateFormData({ subCounty: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="text"
          placeholder="Town/City"
          value={formData.town || ""}
          onChange={(e) => updateFormData({ town: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="text"
          placeholder="Estate/Village"
          value={formData.estate || ""}
          onChange={(e) => updateFormData({ estate: e.target.value })}
          className="border p-3 rounded-lg"
        />
      </div>
    </div>
  );
}
