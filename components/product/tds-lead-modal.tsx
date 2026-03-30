"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitLead } from "@/lib/supabase";
import { FileText, CircleCheck as CheckCircle, Loader as Loader2 } from "lucide-react";

interface TDSLeadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productCategory: string;
}

export function TDSLeadModal({ open, onOpenChange, productCategory }: TDSLeadModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company_name: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await submitLead({
        ...formData,
        product_category: productCategory,
        request_type: 'tds',
      });
      setIsSuccess(true);
    } catch (err) {
      setError("Failed to submit. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setIsSuccess(false);
      setError(null);
      setFormData({ name: "", email: "", company_name: "", phone: "" });
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-brand-teal" />
            </div>
            <DialogTitle className="text-2xl mb-2 text-deep-blue">Request Received</DialogTitle>
            <DialogDescription className="text-charcoal-gray">
              Our technical team will email the Technical Data Sheet to you shortly.
            </DialogDescription>
            <Button
              onClick={handleClose}
              className="mt-6 bg-brand-teal hover:bg-brand-teal/90"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand-teal" />
                </div>
                <div>
                  <DialogTitle className="text-xl text-deep-blue">Request Technical Data Sheet</DialogTitle>
                </div>
              </div>
              <DialogDescription className="text-charcoal-gray">
                Fill in your details and our technical team will email the TDS to you shortly.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-deep-blue">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="focus-visible:ring-brand-teal"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-deep-blue">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="focus-visible:ring-brand-teal"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-deep-blue">
                  Company Name
                </Label>
                <Input
                  id="company"
                  placeholder="Your company name (optional)"
                  value={formData.company_name}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                  className="focus-visible:ring-brand-teal"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-deep-blue">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91-XXXXX-XXXXX (optional)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="focus-visible:ring-brand-teal"
                />
              </div>

              {error && (
                <p className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full bg-brand-teal hover:bg-brand-teal/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Request TDS"
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
