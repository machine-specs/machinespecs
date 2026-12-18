"use client";

import React, { useState } from "react";
import { useCompare } from "@/context/CompareContext";
import { X, AlertCircle, Send } from "lucide-react";

export function LeadQuoteModal() {
  const { isQuoteModalOpen, closeQuoteModal, quoteTarget } = useCompare();

  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [requestType, setRequestType] = useState<string>("Price Quote");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isQuoteModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          companyName,
          phone,
          email,
          city,
          requestType,
          equipmentModelId: quoteTarget.modelId,
          notes: `${quoteTarget.modelTitle ? `[Model: ${quoteTarget.modelTitle}] ` : ""}${notes}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg("");
    setCustomerName("");
    setCompanyName("");
    setPhone("");
    setEmail("");
    setCity("");
    setNotes("");
    closeQuoteModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 font-sans">
      <div className="bg-white border border-neutral-400 w-full max-w-lg overflow-hidden relative shadow-2xl">
        {/* Header */}
        <div className="bg-neutral-900 text-white px-6 py-4 flex items-center justify-between border-b border-neutral-800">
          <div>
            <div className="text-xs uppercase font-mono tracking-wider text-neutral-400 font-bold">
              EQUIPMENT RFQ DESK
            </div>
            <h3 className="text-base font-bold text-white uppercase mt-0.5">
              {quoteTarget.modelTitle ? `RFQ: ${quoteTarget.modelTitle}` : "Equipment Procurement Inquiry"}
            </h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="text-neutral-400 hover:text-white p-1 hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="p-5 bg-neutral-50 border border-neutral-200">
              <div className="font-mono text-sm font-bold text-neutral-900 uppercase">
                [ Inquiry Registered Successfully ]
              </div>
              <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                Your technical requirement has been queued for dealer quotation and parts availability verification.
              </p>
            </div>
            <div>
              <button
                onClick={handleResetAndClose}
                className="btn-mcmaster-primary"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            {errorMsg && (
              <div className="p-3 bg-neutral-100 border border-neutral-400 text-sm text-neutral-900 font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-black shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono">
                Inquiry Type
              </label>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {["Price Quote", "Spare Parts", "Technical Sizing"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRequestType(type)}
                    className={`py-2 px-1 border text-center transition-none ${
                      requestType === type
                        ? "bg-neutral-900 text-white font-bold border-neutral-900"
                        : "bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                  Contact Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Sharma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full mcmaster-input"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                  Company / Organization
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apex Engineering Ltd"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full mcmaster-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                  Mobile Number *
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-sm font-mono text-neutral-500">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full pl-12 mcmaster-input font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mcmaster-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                Installation Location / Industrial City *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. MIDC Bhosari, Pune / Manesar, Haryana"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full mcmaster-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                Technical Specifications & Notes
              </label>
              <textarea
                rows={3}
                placeholder="Specify delivery lead time, AMF control panel options, or filter part numbers..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full mcmaster-input resize-none"
              ></textarea>
            </div>

            <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
              <span className="text-xs text-neutral-500 font-mono">
                Direct authorized dealer response
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-mcmaster-primary disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Dispatching...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
