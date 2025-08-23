import { useState } from "react";

export default function useSignupValidation({ currentStep, formData }) {
  const [errors, setErrors] = useState({});

  const validateStep = () => {
    const e = {};

    switch (currentStep) {
      case 1:
        if (!formData.accountType) e.accountType = "Please select an account type";
        break;
      case 2:
        if (!formData.email) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
          e.email = "Enter a valid email";
        break;
      case 3:
        if (!formData.phone) e.phone = "Phone number required";
        if (!formData.nationalId) e.nationalId = "National ID is required";
        break;
      case 4:
        if (!formData.otpMethod) e.otpMethod = "Select a verification method";
        break;
      case 5:
        if (!formData.otp) e.otp = "Enter the 6-digit code";
        break;
      case 6:
        if (!formData.firstName) e.firstName = "First name required";
        if (!formData.lastName) e.lastName = "Last name required";
        if (!formData.gender) e.gender = "Gender required";
        break;
      case 7:
        if (formData.accountType === "ORGANIZATION") {
          if (!formData.organizationName) e.organizationName = "Organization name required";
        } else {
          if (!formData.country) e.country = "Country required";
          if (!formData.county) e.county = "County required";
        }
        break;
      case 8:
        if (formData.accountType === "INDIVIDUAL") {
          if (!formData.password) e.password = "Password required";
          if (!formData.confirmPassword) e.confirmPassword = "Confirm password required";
          else if (formData.password !== formData.confirmPassword)
            e.confirmPassword = "Passwords do not match";
        }
        break;
      case 9:
        if (!formData.password) e.password = "Password required";
        break;
      default:
        break;
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return { validateStep, errors };
}
