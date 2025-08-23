import React from "react";

export default function Step7OrganizationInfo({ formData, updateFormData, errors }) {
  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-6">Organization Information</h2>

      <input
        type="text"
        placeholder="Organization Name"
        value={formData.organizationName || ""}
        onChange={(e) => updateFormData({ organizationName: e.target.value })}
        className="w-full border p-3 rounded-lg mb-4"
      />

      <h3 className="text-lg font-medium mb-2">Contact Person</h3>
      <div className="grid gap-4">
        <input
          type="text"
          placeholder="First Name"
          value={formData.contactFirstName || ""}
          onChange={(e) => updateFormData({ contactFirstName: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={formData.contactLastName || ""}
          onChange={(e) => updateFormData({ contactLastName: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="tel"
          placeholder="Phone"
          value={formData.contactPhone || ""}
          onChange={(e) => updateFormData({ contactPhone: e.target.value })}
          className="border p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.contactEmail || ""}
          onChange={(e) => updateFormData({ contactEmail: e.target.value })}
          className="border p-3 rounded-lg"
        />
      </div>
    </div>
  );
}
