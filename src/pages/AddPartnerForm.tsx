import { useState, useRef } from "react";
import {
  User, Building2, MapPin, Phone, FileText, Camera,
  Upload, CheckCircle2, Shield, ArrowLeft, ArrowRight, X, IndianRupee
} from "lucide-react";

import { Drawer } from "../components/ui/Drawer";

const stepsMeta = [
  { title: "Personal Info", icon: User },
  { title: "Business Details", icon: Building2 },
  { title: "Documents", icon: FileText },
  { title: "Review", icon: CheckCircle2 },
];

interface AddPartnerFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddPartnerForm({ isOpen, onClose }: AddPartnerFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    businessName: "",
    address: "",
    fixDeposit: "",
  });

  const [files, setFiles] = useState<Record<string, File | null>>({
    profile: null,
    aadhaar: null,
    pan: null,
  });

  const fileInputRefs = {
    profile: useRef<HTMLInputElement>(null),
    aadhaar: useRef<HTMLInputElement>(null),
    pan: useRef<HTMLInputElement>(null),
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const formatMobile = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 10);
    if (cleaned.length > 5) return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    return cleaned;
  };

  const handleFile = (file: File | undefined, type: string) => {
    if (!file) return;
    setFiles(prev => ({ ...prev, [type]: file }));
    if (errors[type]) setErrors(prev => { const n = { ...prev }; delete n[type]; return n; });
  };

  const removeFile = (type: string) => {
    setFiles(prev => ({ ...prev, [type]: null }));
  };

  const handleDrop = (e: React.DragEvent, type: string) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFile(file, type);
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Full name is required";
      if (!formData.mobile.trim()) newErrors.mobile = "Mobile number is required";
      else if (formData.mobile.replace(/\s/g, "").length !== 10) newErrors.mobile = "Enter a valid 10-digit number";
    }

    if (step === 2) {
      if (!formData.businessName.trim()) newErrors.businessName = "Business name is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.fixDeposit.trim()) newErrors.fixDeposit = "Deposit amount is required";
    }

    if (step === 3) {
      if (!files.profile) newErrors.profile = "Profile photo is required";
      if (!files.aadhaar) newErrors.aadhaar = "Aadhaar card is required";
      if (!files.pan) newErrors.pan = "PAN card is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    if (step < 4) setStep(step + 1);
    else {
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormData({ name: "", mobile: "", businessName: "", address: "", fixDeposit: "" });
    setFiles({ profile: null, aadhaar: null, pan: null });
    setErrors({});
  };

  const handleClose = () => {
    onClose();
    if (isSubmitted) setTimeout(resetForm, 300); // Reset after animation
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const fileUploadConfig = [
    { key: "profile", label: "Profile Photo", icon: Camera, accept: "image/*", hint: "JPG, PNG • Max 5MB" },
    { key: "aadhaar", label: "Aadhaar Card", icon: Upload, accept: "image/*,.pdf", hint: "PDF, JPG, PNG • Max 10MB" },
    { key: "pan", label: "PAN Card", icon: Upload, accept: "image/*,.pdf", hint: "PDF, JPG, PNG • Max 10MB" },
  ];

  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center py-12 gap-6 text-center animate-fadeIn">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center ring-8 ring-emerald-50">
        <CheckCircle2 className="w-10 h-10 text-emerald-600" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold font-heading text-slate-800">Application Submitted!</h2>
        <p className="text-sm text-slate-500 max-w-xs mx-auto">
          The profile for <span className="font-semibold text-slate-800">{formData.businessName || "New Partner"}</span> has been created. Our team will verify the documents shortly.
        </p>
      </div>
    </div>
  );

  const renderFooter = () => {
    if (isSubmitted) {
      return (
        <button onClick={handleClose} className="btn-primary w-full py-3">
          Back to Dashboard
        </button>
      );
    }

    return (
      <div className="flex gap-3 w-full">
        {step > 1 && (
          <button onClick={handlePrev} className="btn-outline flex-1">
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
        )}
        <button onClick={handleNext} className="btn-primary flex-1">
          {step === 4 ? "Submit Application" : "Continue"}
          {step < 4 && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    );
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={handleClose}
      title={isSubmitted ? "" : "Add New Partner"}
      width="max-w-xl"
      footer={renderFooter()}
    >
      {isSubmitted ? renderSuccess() : (
        <div className="space-y-6">
          {/* Step Indicator */}
          <div className="flex items-center justify-between gap-1 mb-8">
            {stepsMeta.map((s, i) => {
              const StepIcon = s.icon;
              const isActive = step === i + 1;
              const isCompleted = step > i + 1;

              return (
                <div key={i} className="flex-1 flex flex-col items-center relative">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                      transition-all duration-300 ring-2 ring-offset-2
                      ${isActive ? "bg-primary text-white ring-primary" :
                        isCompleted ? "bg-emerald-500 text-white ring-emerald-500" :
                        "bg-slate-100 text-slate-400 ring-transparent"}
                    `}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <StepIcon className="w-4 h-4" />}
                  </div>
                  <span className={`text-[10px] sm:text-xs mt-2 text-center font-medium transition-colors
                    ${isActive ? "text-primary" : isCompleted ? "text-emerald-600" : "text-slate-400"}`}>
                    {s.title}
                  </span>

                  {/* Connector */}
                  {i < stepsMeta.length - 1 && (
                    <div className={`absolute top-5 left-[55%] w-full h-0.5 -z-10 transition-colors duration-300
                      ${isCompleted ? "bg-emerald-400" : "bg-slate-200"}`} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step Content */}
          <div className="min-h-[280px]" style={{ animation: "fadeIn 0.3s ease-out" }} key={step}>
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <User className="w-4 h-4 text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                  </div>
                  <input
                    className={`input ${errors.name ? "!border-red-400 !ring-red-100" : ""}`}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">Mobile Number</label>
                  </div>
                  <div className={`flex items-stretch border rounded-lg overflow-hidden transition-all
                    focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary
                    ${errors.mobile ? "border-red-400 ring-1 ring-red-100" : "border-border"}`}>
                    <span className="px-3 flex items-center text-slate-500 text-sm bg-slate-50 border-r border-border">+91</span>
                    <input
                      className="flex-1 px-3 py-2.5 text-sm outline-none bg-white"
                      placeholder="98765 43210"
                      value={formData.mobile}
                      onChange={(e) => handleChange("mobile", formatMobile(e.target.value))}
                      maxLength={11}
                      inputMode="numeric"
                    />
                  </div>
                  {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">Business Name</label>
                  </div>
                  <input
                    className={`input ${errors.businessName ? "!border-red-400 !ring-red-100" : ""}`}
                    placeholder="Enter business name"
                    value={formData.businessName}
                    onChange={(e) => handleChange("businessName", e.target.value)}
                  />
                  {errors.businessName && <p className="text-xs text-red-500 mt-1">{errors.businessName}</p>}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">Business Address</label>
                  </div>
                  <textarea
                    className={`input h-24 resize-none ${errors.address ? "!border-red-400 !ring-red-100" : ""}`}
                    placeholder="Enter complete business address"
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                  />
                  {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <IndianRupee className="w-4 h-4 text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">Fix Deposit Amount</label>
                  </div>
                  <div className={`flex items-stretch border rounded-lg overflow-hidden transition-all
                    focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary
                    ${errors.fixDeposit ? "border-red-400 ring-1 ring-red-100" : "border-border"}`}>
                    <span className="px-3 flex items-center text-slate-500 text-sm font-semibold bg-slate-50 border-r border-border">₹</span>
                    <input
                      className="flex-1 px-3 py-2.5 text-sm outline-none bg-white"
                      placeholder="50,000"
                      value={formData.fixDeposit}
                      onChange={(e) => handleChange("fixDeposit", e.target.value)}
                      inputMode="numeric"
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-1 italic">Minimum deposit: ₹50,000</p>
                  {errors.fixDeposit && <p className="text-xs text-red-500 mt-1">{errors.fixDeposit}</p>}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                {fileUploadConfig.map(({ key, label, icon: UploadIcon, accept, hint }) => (
                  <div key={key}>
                    <label className="text-sm font-medium text-slate-700 mb-1.5 block">
                      {label} <span className="text-red-500">*</span>
                    </label>

                    <div
                      className={`
                        border-2 border-dashed rounded-xl p-5 text-center cursor-pointer
                        transition-all duration-200
                        ${errors[key] ? "border-red-300 bg-red-50/50" :
                          files[key] ? "border-emerald-300 bg-emerald-50/50" :
                          "border-slate-200 hover:border-primary/50 hover:bg-primary/[0.02]"}
                      `}
                      onClick={() => fileInputRefs[key as keyof typeof fileInputRefs].current?.click()}
                      onDrop={(e) => handleDrop(e, key)}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      <input
                        ref={fileInputRefs[key as keyof typeof fileInputRefs]}
                        type="file"
                        className="hidden"
                        accept={accept}
                        onChange={(e) => handleFile(e.target.files?.[0], key)}
                      />

                      {files[key] ? (
                        <div className="flex items-center gap-3 text-left">
                          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-700 truncate">{files[key]!.name}</p>
                            <p className="text-xs text-slate-400">{(files[key]!.size / 1024).toFixed(0)} KB</p>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); removeFile(key); }}
                            className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      ) : (
                        <div className="py-2">
                          <UploadIcon className="w-7 h-7 text-slate-300 mx-auto mb-2" />
                          <p className="text-sm text-slate-500">Click or drag to upload</p>
                          <p className="text-xs text-slate-400 mt-0.5">{hint}</p>
                        </div>
                      )}
                    </div>
                    {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="card p-4 space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Personal Info</h4>
                    <div className="space-y-1.5">
                      <ReviewRow label="Name" value={formData.name} />
                      <ReviewRow label="Mobile" value={`+91 ${formData.mobile}`} />
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Business Details</h4>
                    <div className="space-y-1.5">
                      <ReviewRow label="Business" value={formData.businessName} />
                      <ReviewRow label="Address" value={formData.address} />
                      <ReviewRow label="Fix Deposit" value={`₹${formData.fixDeposit}`} highlight />
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Documents</h4>
                    <div className="space-y-1.5">
                      <ReviewRow label="Profile" value={files.profile ? "Uploaded ✓" : "Missing"} success={!!files.profile} />
                      <ReviewRow label="Aadhaar" value={files.aadhaar ? "Uploaded ✓" : "Missing"} success={!!files.aadhaar} />
                      <ReviewRow label="PAN Card" value={files.pan ? "Uploaded ✓" : "Missing"} success={!!files.pan} />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>By submitting, I confirm all information is accurate and agree to the Terms & Conditions.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
}

/* Helper component */
function ReviewRow({ label, value, highlight, success }: {
  label: string; value: string; highlight?: boolean; success?: boolean;
}) {
  return (
    <div className="flex justify-between items-center gap-2 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className={`font-medium text-right truncate max-w-[60%]
        ${highlight ? "text-primary" : success !== undefined ? (success ? "text-emerald-600" : "text-red-500") : "text-slate-800"}`}>
        {value || "—"}
      </span>
    </div>
  );
}