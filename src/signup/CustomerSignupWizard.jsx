import React, { useState } from "react";
import StepHeaderLogo from "./StepHeaderLogo";
import StepNav from "./StepNav";

// ✅ import from the steps/ directory
import Step1AccountType from "./steps/Step1AccountType";
import Step2Email from "./steps/Step2Email";
import Step3Phone from "./steps/Step3Phone";
import Step4OtpMethod from "./steps/Step4OtpMethod";
import Step5OtpVerify from "./steps/Step5OtpVerify";
import Step6PersonalInfo from "./steps/Step6PersonalInfo";
import Step7IndividualLocation from "./steps/Step7IndividualLocation";
import Step7OrganizationInfo from "./steps/Step7OrganizationInfo";
import Step8IndividualSecurity from "./steps/Step8IndividualSecurity";
import Step8OrganizationLocation from "./steps/Step8OrganizationLocation";

export default function CustomerSignupWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFormData = (data) => setFormData((prev) => ({ ...prev, ...data }));

  const nextStep = () => setCurrentStep((s) => s + 1);
  const prevStep = () => setCurrentStep((s) => Math.max(1, s - 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // TODO: submit to API
      console.log("Final payload:", formData);
      alert("✅ Account created successfully!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1AccountType
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            setErrors={setErrors}
          />
        );
      case 2:
        return (
          <Step2Email
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 3:
        return (
          <Step3Phone
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 4:
        return (
          <Step4OtpMethod
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 5:
        return (
          <Step5OtpVerify
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            handleVerifyOTP={() => console.log("OTP verify…")}
            handleSendOTP={() => console.log("Send OTP…")}
            isSubmitting={isSubmitting}
          />
        );
      case 6:
        return (
          <Step6PersonalInfo
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 7:
        return formData.accountType === "ORGANIZATION" ? (
          <Step7OrganizationInfo
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        ) : (
          <Step7IndividualLocation
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 8:
        return formData.accountType === "ORGANIZATION" ? (
          <Step8OrganizationLocation
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        ) : (
          <Step8IndividualSecurity
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  const isLastStep = currentStep === 8; // both flows end at 8 in your setup

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-lg">
      <StepHeaderLogo />

      {renderStep()}

      <StepNav
        currentStep={currentStep}
        totalSteps={8}
        prevStep={prevStep}
        nextStep={nextStep}
        isLastStep={isLastStep}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

