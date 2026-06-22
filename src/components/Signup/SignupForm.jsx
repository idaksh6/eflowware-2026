import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import TalkToExpert from '../global/TalkToExpert';

import Select from 'react-select';

const countryOptions = [
    { value: "Afghanistan", label: "Afghanistan" },
    { value: "Albania", label: "Albania" },
    { value: "Algeria", label: "Algeria" },
    { value: "Andorra", label: "Andorra" },
    { value: "Angola", label: "Angola" },
    { value: "Antigua and Barbuda", label: "Antigua and Barbuda" },
    { value: "Argentina", label: "Argentina" },
    { value: "Armenia", label: "Armenia" },
    { value: "Australia", label: "Australia" },
    { value: "Austria", label: "Austria" },
    { value: "Azerbaijan", label: "Azerbaijan" },
    { value: "Bahamas", label: "Bahamas" },
    { value: "Bahrain", label: "Bahrain" },
    { value: "Bangladesh", label: "Bangladesh" },
    { value: "Barbados", label: "Barbados" },
    { value: "Belarus", label: "Belarus" },
    { value: "Belgium", label: "Belgium" },
    { value: "Belize", label: "Belize" },
    { value: "Benin", label: "Benin" },
    { value: "Bhutan", label: "Bhutan" },
    { value: "Bolivia", label: "Bolivia" },
    { value: "Bosnia and Herzegovina", label: "Bosnia and Herzegovina" },
    { value: "Botswana", label: "Botswana" },
    { value: "Brazil", label: "Brazil" },
    { value: "Brunei", label: "Brunei" },
    { value: "Bulgaria", label: "Bulgaria" },
    { value: "Burkina Faso", label: "Burkina Faso" },
    { value: "Burundi", label: "Burundi" },
    { value: "Côte d'Ivoire", label: "Côte d'Ivoire" },
    { value: "Cabo Verde", label: "Cabo Verde" },
    { value: "Cambodia", label: "Cambodia" },
    { value: "Cameroon", label: "Cameroon" },
    { value: "Canada", label: "Canada" },
    { value: "Central African Republic", label: "Central African Republic" },
    { value: "Chad", label: "Chad" },
    { value: "Chile", label: "Chile" },
    { value: "China", label: "China" },
    { value: "Colombia", label: "Colombia" },
    { value: "Comoros", label: "Comoros" },
    { value: "Congo (Congo-Brazzaville)", label: "Congo (Congo-Brazzaville)" },
    { value: "Costa Rica", label: "Costa Rica" },
    { value: "Croatia", label: "Croatia" },
    { value: "Cuba", label: "Cuba" },
    { value: "Cyprus", label: "Cyprus" },
    { value: "Czechia (Czech Republic)", label: "Czechia (Czech Republic)" },
    { value: "Democratic Republic of the Congo", label: "Democratic Republic of the Congo" },
    { value: "Denmark", label: "Denmark" },
    { value: "Djibouti", label: "Djibouti" },
    { value: "Dominica", label: "Dominica" },
    { value: "Dominican Republic", label: "Dominican Republic" },
    { value: "Ecuador", label: "Ecuador" },
    { value: "Egypt", label: "Egypt" },
    { value: "El Salvador", label: "El Salvador" },
    { value: "Equatorial Guinea", label: "Equatorial Guinea" },
    { value: "Eritrea", label: "Eritrea" },
    { value: "Estonia", label: "Estonia" },
    { value: "Eswatini", label: "Eswatini" },
    { value: "Ethiopia", label: "Ethiopia" },
    { value: "Fiji", label: "Fiji" },
    { value: "Finland", label: "Finland" },
    { value: "France", label: "France" },
    { value: "Gabon", label: "Gabon" },
    { value: "Gambia", label: "Gambia" },
    { value: "Georgia", label: "Georgia" },
    { value: "Germany", label: "Germany" },
    { value: "Ghana", label: "Ghana" },
    { value: "Greece", label: "Greece" },
    { value: "Grenada", label: "Grenada" },
    { value: "Guatemala", label: "Guatemala" },
    { value: "Guinea", label: "Guinea" },
    { value: "Guinea-Bissau", label: "Guinea-Bissau" },
    { value: "Guyana", label: "Guyana" },
    { value: "Haiti", label: "Haiti" },
    { value: "Holy See", label: "Holy See" },
    { value: "Honduras", label: "Honduras" },
    { value: "Hungary", label: "Hungary" },
    { value: "Iceland", label: "Iceland" },
    { value: "India", label: "India" },
    { value: "Indonesia", label: "Indonesia" },
    { value: "Iran", label: "Iran" },
    { value: "Iraq", label: "Iraq" },
    { value: "Ireland", label: "Ireland" },
    { value: "Israel", label: "Israel" },
    { value: "Italy", label: "Italy" },
    { value: "Jamaica", label: "Jamaica" },
    { value: "Japan", label: "Japan" },
    { value: "Jordan", label: "Jordan" },
    { value: "Kazakhstan", label: "Kazakhstan" },
    { value: "Kenya", label: "Kenya" },
    { value: "Kiribati", label: "Kiribati" },
    { value: "Kuwait", label: "Kuwait" },
    { value: "Kyrgyzstan", label: "Kyrgyzstan" },
    { value: "Laos", label: "Laos" },
    { value: "Latvia", label: "Latvia" },
    { value: "Lebanon", label: "Lebanon" },
    { value: "Lesotho", label: "Lesotho" },
    { value: "Liberia", label: "Liberia" },
    { value: "Libya", label: "Libya" },
    { value: "Liechtenstein", label: "Liechtenstein" },
    { value: "Lithuania", label: "Lithuania" },
    { value: "Luxembourg", label: "Luxembourg" },
    { value: "Madagascar", label: "Madagascar" },
    { value: "Malawi", label: "Malawi" },
    { value: "Malaysia", label: "Malaysia" },
    { value: "Maldives", label: "Maldives" },
    { value: "Mali", label: "Mali" },
    { value: "Malta", label: "Malta" },
    { value: "Marshall Islands", label: "Marshall Islands" },
    { value: "Mauritania", label: "Mauritania" },
    { value: "Mauritius", label: "Mauritius" },
    { value: "Mexico", label: "Mexico" },
    { value: "Micronesia", label: "Micronesia" },
    { value: "Moldova", label: "Moldova" },
    { value: "Monaco", label: "Monaco" },
    { value: "Mongolia", label: "Mongolia" },
    { value: "Montenegro", label: "Montenegro" },
    { value: "Morocco", label: "Morocco" },
    { value: "Mozambique", label: "Mozambique" },
    { value: "Myanmar (formerly Burma)", label: "Myanmar (formerly Burma)" },
    { value: "Namibia", label: "Namibia" },
    { value: "Nauru", label: "Nauru" },
    { value: "Nepal", label: "Nepal" },
    { value: "Netherlands", label: "Netherlands" },
    { value: "New Zealand", label: "New Zealand" },
    { value: "Nicaragua", label: "Nicaragua" },
    { value: "Niger", label: "Niger" },
    { value: "Nigeria", label: "Nigeria" },
    { value: "North Korea", label: "North Korea" },
    { value: "North Macedonia", label: "North Macedonia" },
    { value: "Norway", label: "Norway" },
    { value: "Oman", label: "Oman" },
    { value: "Pakistan", label: "Pakistan" },
    { value: "Palau", label: "Palau" },
    { value: "Palestine State", label: "Palestine State" },
    { value: "Panama", label: "Panama" },
    { value: "Papua New Guinea", label: "Papua New Guinea" },
    { value: "Paraguay", label: "Paraguay" },
    { value: "Peru", label: "Peru" },
    { value: "Philippines", label: "Philippines" },
    { value: "Poland", label: "Poland" },
    { value: "Portugal", label: "Portugal" },
    { value: "Qatar", label: "Qatar" },
    { value: "Romania", label: "Romania" },
    { value: "Russia", label: "Russia" },
    { value: "Rwanda", label: "Rwanda" },
    { value: "Saint Kitts and Nevis", label: "Saint Kitts and Nevis" },
    { value: "Saint Lucia", label: "Saint Lucia" },
    { value: "Saint Vincent and the Grenadines", label: "Saint Vincent and the Grenadines" },
    { value: "Samoa", label: "Samoa" },
    { value: "San Marino", label: "San Marino" },
    { value: "Sao Tome and Principe", label: "Sao Tome and Principe" },
    { value: "Saudi Arabia", label: "Saudi Arabia" },
    { value: "Senegal", label: "Senegal" },
    { value: "Serbia", label: "Serbia" },
    { value: "Seychelles", label: "Seychelles" },
    { value: "Sierra Leone", label: "Sierra Leone" },
    { value: "Singapore", label: "Singapore" },
    { value: "Slovakia", label: "Slovakia" },
    { value: "Slovenia", label: "Slovenia" },
    { value: "Solomon Islands", label: "Solomon Islands" },
    { value: "Somalia", label: "Somalia" },
    { value: "South Africa", label: "South Africa" },
    { value: "South Korea", label: "South Korea" },
    { value: "South Sudan", label: "South Sudan" },
    { value: "Spain", label: "Spain" },
    { value: "Sri Lanka", label: "Sri Lanka" },
    { value: "Sudan", label: "Sudan" },
    { value: "Suriname", label: "Suriname" },
    { value: "Sweden", label: "Sweden" },
    { value: "Switzerland", label: "Switzerland" },
    { value: "Syria", label: "Syria" },
    { value: "Tajikistan", label: "Tajikistan" },
    { value: "Tanzania", label: "Tanzania" },
    { value: "Thailand", label: "Thailand" },
    { value: "Timor-Leste", label: "Timor-Leste" },
    { value: "Togo", label: "Togo" },
    { value: "Tonga", label: "Tonga" },
    { value: "Trinidad and Tobago", label: "Trinidad and Tobago" },
    { value: "Tunisia", label: "Tunisia" },
    { value: "Turkey", label: "Turkey" },
    { value: "Turkmenistan", label: "Turkmenistan" },
    { value: "Tuvalu", label: "Tuvalu" },
    { value: "Uganda", label: "Uganda" },
    { value: "Ukraine", label: "Ukraine" },
    { value: "United Arab Emirates", label: "United Arab Emirates" },
    { value: "United Kingdom", label: "United Kingdom" },
    { value: "United States of America", label: "United States of America" },
    { value: "Uruguay", label: "Uruguay" },
    { value: "Uzbekistan", label: "Uzbekistan" },
    { value: "Vanuatu", label: "Vanuatu" },
    { value: "Venezuela", label: "Venezuela" },
    { value: "Vietnam", label: "Vietnam" },
    { value: "Yemen", label: "Yemen" },
    { value: "Zambia", label: "Zambia" },
    { value: "Zimbabwe", label: "Zimbabwe" }
];



const customStyles = { control: (provided, state) => ({ ...provided, backgroundColor: "transparent", borderColor: state.isFocused ? "#f97316" : "#DEDEDE", borderRadius: "0.25rem", padding: "0.1rem 0.1rem", boxShadow: "none", minHeight: "42px", "&:hover": { borderColor: state.isFocused ? "#f97316" : "#DEDEDE" } }), option: (provided, state) => ({ ...provided, fontSize: "0.875rem", color: state.isSelected ? "white" : "#7A7A7A", backgroundColor: state.isSelected ? "#f97316" : "transparent", "&:hover": { backgroundColor: state.isSelected ? "#f97316" : "#f3f4f6" } }), singleValue: (provided) => ({ ...provided, fontSize: "0.875rem", color: "#7A7A7A" }), placeholder: (provided) => ({ ...provided, fontSize: "0.875rem", color: "#7A7A7A" }) };

const industryOptions = [
    { value: "technology", label: "Technology" },
    { value: "finance", label: "Finance" },
    { value: "healthcare", label: "Healthcare" },
    { value: "education", label: "Education" },
    { value: "logistics_and_supply_chain", label: "Logistics and Supply Chain" },
    { value: "luxury_goods", label: "Luxury Goods" },
    { value: "machinery_and_heavy_equipment", label: "Machinery and Heavy Equipment" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "media", label: "Media" },
    { value: "medical_devices_and_supplies", label: "Medical Devices & Supplies" },
    { value: "mining", label: "Mining" },
    { value: "music", label: "Music" },
    { value: "personal_services", label: "Personal Services" },
    { value: "pet_care_and_supplies", label: "Pet Care & Supplies" },
    { value: "pharmaceutical", label: "Pharmaceutical" },
    { value: "other", label: "Other" }
];

const SigninForm = () => {
    const navigate = useNavigate();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false); // for modal
    const [isOtherIndustrySubmitted, setIsOtherIndustrySubmitted] = useState(false);

    const [countries, setCountries] = useState(countryOptions);
    const [industries, setIndustries] = useState(industryOptions);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // TODO: Fetch options from API and update state
    useEffect(() => {
        // async function fetchOptions() {
        //     const response = await fetch('/api/options');
        //     const data = await response.json();
        //     setCountries(data.countries);
        //     setIndustries(data.industries);
        // }
        // fetchOptions();
    }, []);

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', accountName: '', password: '',
        companyName: '', country: null, industry: null,
        currentRole: '', companySize: '', department: ''
    });
    const [errors, setErrors] = useState({});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleRadioChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSelectChange = (name, selectedOption) => {
        setFormData(prev => ({ ...prev, [name]: selectedOption }));
        if (name === 'industry') {
            setIsOtherIndustrySubmitted(false);
        }
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const togglePasswordVisibility = (event) => {
        event.preventDefault();
        setIsPasswordVisible((prevState) => !prevState);
    };

    const handleChange = (event) => {
        setIsChecked(event.target.checked);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.accountName.trim()) newErrors.accountName = 'Account name is required';

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
            newErrors.password = 'Password must include at least 1 special character';
        }

        if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
        if (!formData.country) newErrors.country = 'Country is required';
        if (!formData.industry) {
            newErrors.industry = 'Industry segment is required';
        } else if (formData.industry.value === 'other' && !isOtherIndustrySubmitted) {
            newErrors.industry = 'Please complete the inquiry form by clicking the link below before signing up.';
        }
        if (!formData.currentRole) newErrors.currentRole = 'Current role is required';
        if (!formData.companySize) newErrors.companySize = 'Company size is required';
        if (!formData.department) newErrors.department = 'Department is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setIsSubmitting(true);
            try {
                // TODO: Submit to API here
                // const response = await fetch('/api/signup', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(formData)
                // });
                // if (!response.ok) throw new Error('API Error');

                // Simulating API latency
                await new Promise(resolve => setTimeout(resolve, 1000));
                navigate('/project-setup');
            } catch (error) {
                console.error("Submission failed:", error);
                // Handle API errors here
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className='bg-no-repeat bg-cover bg-fixed ' style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}>
            <div className='container mx-auto'>

                <div className='md:py-6'>
                    <form className='w-full py-4' onSubmit={handleSubmit}>
                        <div className='py-8'>
                            <h1 className='text-4xl font-medium text-center pb-2'>You are almost there with The Flowware</h1>
                            <p className="mb-3 text-sm text-center text-gray-700 ">For us to understand you better, please fill in the following information follow by clicking on the Sign Up button</p>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-6 mx-4 justify-center">
                            <div className="w-full lg:w-1/3 px-6 py-10 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] h-fit lg:sticky lg:top-0">
                                <h1 className="mb-2 text-xl font-medium tracking-tight text-gray-900 ">Create Your Account</h1>
                                <hr style={{ borderColor: '#F5F5F5' }} />
                                <div className="mb-4.5 py-4 flex flex-col gap-6">
                                    <div className="w-full ">
                                        <label className="mb-3 block text-sm font-medium text-black ">
                                            First name <span className="text-red-500">*</span>
                                        </label>
                                        <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="Enter first name..." className={`w-full rounded border ${errors.firstName ? 'border-red-500' : 'border-[#DEDEDE]'} bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter `} />
                                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                                    </div>
                                    <div className="w-full ">
                                        <label className="mb-3 block text-sm font-medium text-black ">
                                            Last name <span className="text-red-500">*</span>
                                        </label>
                                        <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Enter last name..." className={`w-full rounded border ${errors.lastName ? 'border-red-500' : 'border-[#DEDEDE]'} bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter `} />
                                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                                    </div>
                                    <div className="w-full ">
                                        <label className="mb-3 block text-sm font-medium text-black ">
                                            Account / User name <span className="text-red-500">*</span>
                                        </label>
                                        <input type="text" name="accountName" value={formData.accountName} onChange={handleInputChange} placeholder="Enter account name..." className={`w-full rounded border ${errors.accountName ? 'border-red-500' : 'border-[#DEDEDE]'} bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter `} />
                                        {errors.accountName && <p className="text-red-500 text-xs mt-1">{errors.accountName}</p>}
                                    </div>
                                    <div className="w-full">
                                        <label className="mb-3 block text-sm font-medium text-black ">
                                            Password <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative ">
                                            <input type={isPasswordVisible ? "text" : "password"} name="password" value={formData.password} onChange={handleInputChange} placeholder="Enter password..." className={`w-full  rounded border ${errors.password ? 'border-red-500' : 'border-[#DEDEDE]'} bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter`} />
                                            <button type="button" className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-600" onClick={togglePasswordVisibility}>
                                                {isPasswordVisible ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                                    </svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                        <p className='text-[10px] font-normal text-gray-700 mt-2'>Password to include at least 8 alphanumeric characters with at least 1 special character.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full lg:w-2/3 px-6 py-10 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] h-fit">
                                <h1 className="mb-2 text-xl font-medium tracking-tight text-gray-900 ">Knowing You Better</h1>
                                <hr style={{ borderColor: '#F5F5F5' }} />

                                <div className="mb-4.5 flex flex-col md:flex-row gap-8 py-4">
                                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                                        <div className="w-full ">
                                            <label className="mb-3 block text-sm font-medium text-black ">
                                                Name of Company? <span className="text-red-500">*</span>
                                            </label>
                                            <input type="text" name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="Enter company name..." className={`w-full rounded border ${errors.companyName ? 'border-red-500' : 'border-[#DEDEDE]'} bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter `} />
                                            {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
                                        </div>
                                        <div className="w-full ">
                                            <label className="mb-3 block text-sm font-medium text-black ">
                                                Your country of operations? <span className="text-red-500">*</span>
                                            </label>
                                            <Select name="country" value={formData.country} onChange={(val) => handleSelectChange('country', val)} options={countries} styles={{ ...customStyles, control: (base, state) => ({ ...customStyles.control(base, state), borderColor: errors.country ? '#ef4444' : customStyles.control(base, state).borderColor }) }} placeholder="- Select country -" />
                                            {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                                        </div>
                                        <div className="w-full ">
                                            <label className="mb-3 block text-sm font-medium text-black ">
                                                Industry segment of your operations? <span className="text-red-500">*</span>
                                            </label>
                                            <Select name="industry" value={formData.industry} onChange={(val) => handleSelectChange('industry', val)} options={industries} styles={{ ...customStyles, control: (base, state) => ({ ...customStyles.control(base, state), borderColor: errors.industry ? '#ef4444' : customStyles.control(base, state).borderColor }) }} placeholder="- Select industry -" />
                                            {errors.industry && <p className="text-red-500 text-xs mt-1">{errors.industry}</p>}
                                        </div>

                                        <div className="w-full mt-2">
                                            <div className="flex gap-3 sm:items-center items-start">
                                                <div className='flex-none bg-white p-2 rounded-full border border-[#DEDEDE] w-10 h-10 flex items-center justify-center'>
                                                    <img className='md:h-auto ' src="/assets/login/technical-support.png" alt="" />
                                                </div>
                                                <div>
                                                    <span className={`text-xs font-normal ${formData.industry?.value === 'other' ? 'text-black' : 'text-[#B3B3B3]'}`}>For Others, please <Link className={`${formData.industry?.value === 'other' ? 'text-orange' : 'text-[#B3B3B3]'} underline underline-offset-1`} data-modal-target="crud-modal" data-modal-toggle="crud-modal" onClick={handleOpenModal} to="#">click here </Link> to fill in the form so that our Support Team can contact you to create this new Industry Segment, just for you.</span>
                                                </div>
                                            </div>
                                        </div>
                                        {isOtherIndustrySubmitted && (
                                            <p className="text-orange text-xs font-medium mt-2">
                                                Your request has been submitted. Our team shall get in contact with you within 3 working days.
                                            </p>
                                        )}
                                    </div>

                                    <div className="w-full md:w-1/2 flex flex-col gap-6">
                                        <div className="w-full ">
                                            <fieldset className={`border-2 ${errors.currentRole ? 'border-red-500' : 'border-[#F5D6C1]'} rounded-lg px-4 pb-4 pt-1`}>
                                                <legend className="text-[15px] font-bold text-black px-2">
                                                    What is your current role? <span className="text-red-500">*</span>
                                                </legend>
                                                <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-[15px] text-black mt-1">
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="Business Owner" onChange={handleRadioChange} checked={formData.currentRole === "Business Owner"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Business Owner</label>
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="Freelance" onChange={handleRadioChange} checked={formData.currentRole === "Freelance"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Freelance</label>
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="C-Suite" onChange={handleRadioChange} checked={formData.currentRole === "C-Suite"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> C-Suite</label>
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="Director / VP / GM" onChange={handleRadioChange} checked={formData.currentRole === "Director / VP / GM"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Director / VP / GM</label>
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="Team Leader" onChange={handleRadioChange} checked={formData.currentRole === "Team Leader"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Team Leader</label>
                                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="currentRole" value="Team Member" onChange={handleRadioChange} checked={formData.currentRole === "Team Member"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Team Member</label>
                                                </div>
                                                {errors.currentRole && <p className="text-red-500 text-xs mt-1">{errors.currentRole}</p>}
                                            </fieldset>
                                        </div>

                                        <div className="w-full ">
                                            <fieldset className={`border-2 ${errors.companySize ? 'border-red-500' : 'border-[#F5D6C1]'} rounded-lg px-4 pb-4 pt-1`}>
                                                <legend className="text-[15px] font-bold text-black px-2">
                                                    No. of people in your company? <span className="text-red-500">*</span>
                                                </legend>
                                                <div className="grid grid-cols-3 gap-y-3 gap-x-2 text-[15px] text-black mt-1">
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="1 ~ 19" onChange={handleRadioChange} checked={formData.companySize === "1 ~ 19"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 1 ~ 19</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="20 ~ 49" onChange={handleRadioChange} checked={formData.companySize === "20 ~ 49"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 20 ~ 49</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="50 ~ 99" onChange={handleRadioChange} checked={formData.companySize === "50 ~ 99"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 50 ~ 99</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="100 ~ 250" onChange={handleRadioChange} checked={formData.companySize === "100 ~ 250"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 100 ~ 250</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="251 ~ 500" onChange={handleRadioChange} checked={formData.companySize === "251 ~ 500"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 251 ~ 500</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="companySize" value="501 ~ 1500" onChange={handleRadioChange} checked={formData.companySize === "501 ~ 1500"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 501 ~ 1500</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap col-span-3 md:col-span-1"><input type="radio" name="companySize" value="1500+" onChange={handleRadioChange} checked={formData.companySize === "1500+"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> 1500+</label>
                                                </div>
                                                {errors.companySize && <p className="text-red-500 text-xs mt-1">{errors.companySize}</p>}
                                            </fieldset>
                                        </div>

                                        <div className="w-full ">
                                            <fieldset className={`border-2 ${errors.department ? 'border-red-500' : 'border-[#F5D6C1]'} rounded-lg px-4 pb-4 pt-1`}>
                                                <legend className="text-[15px] font-bold text-black px-2">
                                                    Department you work in? <span className="text-red-500">*</span>
                                                </legend>
                                                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[15px] text-black mt-1">
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Sales & Marketing" onChange={handleRadioChange} checked={formData.department === "Sales & Marketing"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Sales & Marketing</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Operations" onChange={handleRadioChange} checked={formData.department === "Operations"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Operations</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="HR & Admin" onChange={handleRadioChange} checked={formData.department === "HR & Admin"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> HR & Admin</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="ICT" onChange={handleRadioChange} checked={formData.department === "ICT"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> ICT</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Legal" onChange={handleRadioChange} checked={formData.department === "Legal"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Legal</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Finance" onChange={handleRadioChange} checked={formData.department === "Finance"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Finance</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Training" onChange={handleRadioChange} checked={formData.department === "Training"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Training</label>
                                                    <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap"><input type="radio" name="department" value="Others" onChange={handleRadioChange} checked={formData.department === "Others"} className="w-[18px] h-[18px] appearance-none rounded-full border-2 border-black checked:border-orange bg-white checked:bg-orange bg-clip-content p-[3px] cursor-pointer outline-none" /> Others</label>
                                                </div>
                                                {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
                                            </fieldset>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end mt-4">
                                    <button type="submit" disabled={isSubmitting} className='inline-flex items-center font-medium px-12 py-2 text-base text-center text-white bg-orange rounded-lg hover:bg-orange focus:ring-4 focus:outline-none focus:ring-orange disabled:opacity-50 disabled:cursor-not-allowed'>
                                        {isSubmitting ? 'Signing Up...' : 'Sign Up'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>



            {isModalOpen && (
                <TalkToExpert
                    handleCloseModal={handleCloseModal}
                    onExpertSubmit={() => {
                        setIsOtherIndustrySubmitted(true);
                        handleCloseModal();
                    }}
                />
            )}
        </div>
    )
}

export default SigninForm
