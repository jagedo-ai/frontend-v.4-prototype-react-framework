import React, { useState } from "react";

export default function Step3Phone({ formData, updateFormData, errors }) {
  const [countryCode, setCountryCode] = useState("+254");
  const COUNTRY_CODES = [
    { code: "+254", flag: "🇰🇪" },
    { code: "+256", flag: "🇺🇬" },
    { code: "+255", flag: "🇹🇿" },
    { code: "+250", flag: "🇷🇼" }
  ];

  return (
    <div className="max-w-md mx-auto">
      <img src="/jagedologo.png" alt="JaGedo Logo" className="h-12 mb-6 mx-auto" />
      <h2 className="text-xl font-semibold text-center mb-2">Enter Phone Number</h2>
      <p className="text-gray-500 text-center mb-4">Used for verification and updates</p>

      <div className="flex border rounded-lg overflow-hidden">
        <select
          className="p-2 bg-gray-100"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code}
            </option>
          ))}
        </select>
        <input
          type="tel"
          placeholder="Phone number"
          className="flex-1 p-3 outline-none"
          value={formData.phone || ""}
          onChange={(e) =>
            updateFormData({
              phone: e.target.value,
              fullPhoneNumber: `${countryCode}${e.target.value}`
            })
          }
        />
      </div>
      {errors?.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
    </div>
  );
}
