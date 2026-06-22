import React, { useState } from "react";
import { Link } from "react-router-dom";

function TalkToExpert({ handleCloseModal, onExpertSubmit }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    companyName: "",
    jobTitle: "",
    message: "",
    agreePrivacy: false,
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = "Work Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.workEmail)) {
      newErrors.workEmail = "Invalid email format";
    }
    if (!formData.companyName.trim()) newErrors.companyName = "Company Name is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.agreePrivacy) newErrors.agreePrivacy = "You must agree to the Privacy Statement";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      console.log("Form submitted successfully", formData);
      if (onExpertSubmit) {
        onExpertSubmit();
      } else {
        handleCloseModal();
      }
    }
  };

  return (
    <div
      id="crud-modal"
      tabIndex="-1"
      aria-hidden="true"
      className="overflow-y-auto overflow-x-hidden fixed bottom-0 top-0 right-0 left-0 z-50 bg-black bg-opacity-50 flex justify-center items-center w-full md:inset-0 max-h-full"
    >
      <div className="relative p-4 w-full max-w-6xl max-h-full">
        <div className="relative bg-white rounded-lg shadow-lg">
          {/* Close button */}
          <div className="absolute top-4 right-4 z-10">
            <button
              type="button"
              className="p-2 rounded-full border border-gray-300 bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none"
              onClick={handleCloseModal}
              aria-label="Close"
            >
              <img src="/assets/login/TalktoExpert-CloseIcon.png" alt="Close" />
            </button>
          </div>

          <div className="p-8 md:p-12">
            <h2 className="text-4xl font-normal text-black text-center mb-10">
              Contact Us
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-10">
              {/* Left Column: Text and Submit */}
              <div className="w-full md:w-5/12 flex flex-col gap-6 text-[15px] text-gray-800 font-medium leading-tight">
                <p>
                  We invite you to connect with us using this contact form for any questions or requirements you may have—our team will respond promptly to assist you.
                </p>
                <p>
                  At eFLOWware, we are committed to protecting and respecting your privacy. We encourage you to review our <Link to="#" className="text-[#0563C1] font-bold underline">privacy policy</Link> to understand how your information is processed and the rights you have regarding your personal data.
                </p>
                <p>
                  By submitting this form, you consent to eFLOWware storing and processing the personal information you provided, solely for the purpose of addressing your request and delivering the content you need.
                </p>

                <div className="flex items-start gap-3 mt-4">
                  <input
                    type="checkbox"
                    id="privacy-checkbox"
                    name="agreePrivacy"
                    checked={formData.agreePrivacy}
                    onChange={handleInputChange}
                    className={`mt-1 w-5 h-5 text-blue-600 rounded-sm border ${errors.agreePrivacy ? 'border-red-600' : 'border-gray-600'} focus:ring-blue-500`}
                  />
                  <div>
                    <label htmlFor="privacy-checkbox" className="text-[15px]">
                      By checking the box and clicking “Submit”, you are agreeing to eFLOWware's <Link to="#" className="underline">Privacy Statement</Link>. *
                    </label>
                    {errors.agreePrivacy && <p className="text-red-600 text-xs mt-1">{errors.agreePrivacy}</p>}
                  </div>
                </div>

                <div className="mt-4 flex justify-center md:justify-center">
                  <button
                    type="submit"
                    className="px-10 py-2 bg-orange text-white font-medium rounded hover:bg-[#FF5A14] transition w-32"
                  >
                    submit
                  </button>
                </div>
              </div>

              {/* Right Column: Form Fields in Gray Box */}
              <div className="w-full md:w-7/12">
                <div className="bg-[#E6E6E6] rounded p-8 shadow-[2px_2px_8px_rgba(0,0,0,0.3)] border border-gray-300 h-full">
                  <div className="flex flex-col sm:flex-row gap-8 h-full">

                    {/* Left Inputs */}
                    <div className="w-full sm:w-1/2 flex flex-col justify-between gap-4">
                      <div>
                        <label className="block text-gray-800 text-[15px] mb-1 font-medium">First Name <span className="text-red-600">*</span></label>
                        <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className={`w-full px-3 py-2 bg-white border ${errors.firstName ? 'border-red-600' : 'border-gray-300'} rounded-none outline-none h-10`} />
                        {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-800 text-[15px] mb-1 font-medium">Last Name <span className="text-red-600">*</span></label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className={`w-full px-3 py-2 bg-white border ${errors.lastName ? 'border-red-600' : 'border-gray-300'} rounded-none outline-none h-10`} />
                        {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-800 text-[15px] mb-1 font-medium">Work Email <span className="text-red-600">*</span></label>
                        <input type="email" name="workEmail" value={formData.workEmail} onChange={handleInputChange} className={`w-full px-3 py-2 bg-white border ${errors.workEmail ? 'border-red-600' : 'border-gray-300'} rounded-none outline-none h-10`} />
                        {errors.workEmail && <p className="text-red-600 text-xs mt-1">{errors.workEmail}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-800 text-[15px] mb-1 font-medium">Company Name <span className="text-red-600">*</span></label>
                        <input type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} className={`w-full px-3 py-2 bg-white border ${errors.companyName ? 'border-red-600' : 'border-gray-300'} rounded-none outline-none h-10`} />
                        {errors.companyName && <p className="text-red-600 text-xs mt-1">{errors.companyName}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-800 text-[15px] mb-1 font-medium">Job Title</label>
                        <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleInputChange} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-none outline-none h-10" />
                      </div>
                    </div>

                    {/* Right Textarea */}
                    <div className="w-full sm:w-1/2 flex flex-col h-full">
                      <label className="block text-gray-800 text-[15px] mb-1 font-medium">Your message <span className="text-red-600">*</span></label>
                      <textarea name="message" value={formData.message} onChange={handleInputChange} className={`w-full flex-grow p-3 bg-white border ${errors.message ? 'border-red-600' : 'border-gray-300'} rounded-none outline-none resize-none h-full min-h-[300px]`} />
                      {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
                    </div>

                  </div>
                </div>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TalkToExpert;
