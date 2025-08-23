import React from "react";

/**
 * Bottom navigation bar for the signup wizard.
 * Props:
 *  - currentStep: number
 *  - totalSteps: number
 *  - isLastStep: boolean
 *  - isSubmitting: boolean
 *  - prevStep: () => void
 *  - nextStep: () => void
 *  - handleSubmit: () => void
 */
export default function StepNav({
  currentStep,
  totalSteps,
  isLastStep,
  isSubmitting,
  prevStep,
  nextStep,
  handleSubmit,
}) {
  const primaryLabel = isLastStep ? "Create account" : "Next";

  function onPrimaryClick(e) {
    e.preventDefault();
    if (isLastStep) {
      handleSubmit();
    } else {
      nextStep();
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      {/* Step indicator */}
      <div className="flex items-center justify-center mb-4">
        <span className="text-sm text-gray-500">
          Step <strong>{currentStep}</strong> of <strong>{totalSteps}</strong>
        </span>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between gap-3">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-gray-300 bg-white text-gray-800 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00007a]"
          >
            Back
          </button>
        ) : (
          <span /> /* spacer for alignment */
        )}

        <button
          type="button"
          onClick={onPrimaryClick}
          disabled={isSubmitting}
          className={`inline-flex items-center justify-center h-11 min-w-[140px] px-6 rounded-lg text-white font-semibold transition
            ${isLastStep ? "bg-[#00a63e] hover:bg-[#07933a]" : "bg-[#00007a] hover:bg-[#000069]"}
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00007a]
            disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              {isLastStep ? "Creating account..." : "Please wait..."}
            </>
          ) : (
            <>
              {primaryLabel}
              <span className="ml-2">→</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
