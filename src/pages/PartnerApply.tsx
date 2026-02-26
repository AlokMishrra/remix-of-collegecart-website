import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { User, FileCheck, CheckCircle2, ArrowRight, ArrowLeft, Upload, Send, Loader2 } from "lucide-react";

const steps = [
  { label: "Basic Details", icon: User },
  { label: "KYC Documents", icon: FileCheck },
  { label: "Submitted", icon: CheckCircle2 },
];

const PartnerApply = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userId, setUserId] = useState<string | null>(null);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [basicForm, setBasicForm] = useState({
    fullName: "", phone: "", email: "", course: "", college: "", year: "", vehicleType: "", city: "", message: "",
  });
  const [kycForm, setKycForm] = useState({ aadhaarNumber: "", panNumber: "" });
  const [aadhaarFile, setAadhaarFile] = useState<File | null>(null);
  const [panFile, setPanFile] = useState<File | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/partner/auth"); return; }
      setUserId(session.user.id);

      // Check existing application
      const { data } = await (supabase as any)
        .from("partner_applications")
        .select("*")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (data) {
        if (data.kyc_submitted) {
          navigate("/partner/dashboard");
          return;
        }
        setApplicationId(data.id);
        setBasicForm({
          fullName: data.full_name || "", phone: data.phone || "", email: data.email || "",
          course: data.course || "", college: data.college || "", year: data.year_of_study || "",
          vehicleType: data.vehicle_type || "", city: data.city || "", message: data.message || "",
        });
        if (data.full_name) setStep(2);
      }
    };
    checkAuth();
  }, [navigate]);

  const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setBasicForm({ ...basicForm, [e.target.name]: e.target.value });
  };

  const handleKycChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKycForm({ ...kycForm, [e.target.name]: e.target.value });
  };

  const submitBasicDetails = async () => {
    if (!basicForm.fullName.trim() || !basicForm.phone.trim() || !basicForm.college.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      if (applicationId) {
        await supabase.from("partner_applications").update({
          full_name: basicForm.fullName.trim(),
          phone: basicForm.phone.trim(),
          email: basicForm.email.trim() || null,
          course: basicForm.course.trim() || null,
          college: basicForm.college.trim(),
          year_of_study: basicForm.year || null,
          vehicle_type: basicForm.vehicleType || null,
          city: basicForm.city.trim() || null,
          message: basicForm.message.trim() || null,
        } as any).eq("id", applicationId);
      } else {
        const { data, error } = await supabase.from("partner_applications").insert({
          user_id: userId,
          full_name: basicForm.fullName.trim(),
          phone: basicForm.phone.trim(),
          email: basicForm.email.trim() || null,
          course: basicForm.course.trim() || null,
          college: basicForm.college.trim(),
          year_of_study: basicForm.year || null,
          vehicle_type: basicForm.vehicleType || null,
          city: basicForm.city.trim() || null,
          message: basicForm.message.trim() || null,
        } as any).select().single();
        if (error) throw error;
        setApplicationId((data as any).id);
      }
      setStep(2);
    } catch (err: any) {
      toast({ title: "Error saving details", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const uploadFile = async (file: File, docType: string): Promise<string | null> => {
    const filePath = `${userId}/${docType}-${Date.now()}.${file.name.split('.').pop()}`;
    const { error } = await supabase.storage.from("kyc-documents").upload(filePath, file);
    if (error) throw error;
    return filePath;
  };

  const submitKycDetails = async () => {
    if (!kycForm.aadhaarNumber.trim() || !kycForm.panNumber.trim()) {
      toast({ title: "Please enter Aadhaar and PAN numbers", variant: "destructive" });
      return;
    }
    if (!aadhaarFile || !panFile) {
      toast({ title: "Please upload both Aadhaar and PAN documents", variant: "destructive" });
      return;
    }
    if (kycForm.aadhaarNumber.trim().length !== 12) {
      toast({ title: "Aadhaar number must be 12 digits", variant: "destructive" });
      return;
    }
    if (kycForm.panNumber.trim().length !== 10) {
      toast({ title: "PAN number must be 10 characters", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const aadhaarPath = await uploadFile(aadhaarFile, "aadhaar");
      const panPath = await uploadFile(panFile, "pan");

      await supabase.from("partner_applications").update({
        aadhaar_number: kycForm.aadhaarNumber.trim(),
        pan_number: kycForm.panNumber.trim(),
        aadhaar_doc_url: aadhaarPath,
        pan_doc_url: panPath,
        kyc_submitted: true,
        status: "under_review",
        updated_at: new Date().toISOString(),
      } as any).eq("id", applicationId);

      // Also send WhatsApp notification
      const text = `🚀 *New Partner KYC Submitted - CollegeCart*%0A%0A👤 *Name:* ${encodeURIComponent(basicForm.fullName)}%0A📞 *Phone:* ${encodeURIComponent(basicForm.phone)}%0A🏫 *College:* ${encodeURIComponent(basicForm.college)}%0A📋 *Aadhaar:* ${encodeURIComponent(kycForm.aadhaarNumber)}%0A💳 *PAN:* ${encodeURIComponent(kycForm.panNumber)}%0A%0A⏳ *Status:* UNDER REVIEW`;
      window.open(`https://wa.me/91724831650?text=${text}`, "_blank");

      setStep(3);
    } catch (err: any) {
      toast({ title: "Error uploading KYC", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      {/* Progress Steps */}
      <section className="py-8 md:py-12" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-8">
            Partner <span className="text-primary">Application</span>
          </h1>
          <div className="flex items-center justify-center max-w-lg mx-auto">
            {steps.map((s, i) => (
              <div key={s.label} className="flex items-center">
                <div className={`flex flex-col items-center ${i + 1 <= step ? "text-primary" : "text-muted-foreground"}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${i + 1 <= step ? "bg-primary text-primary-foreground border-primary" : "border-border bg-card"}`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs mt-1 font-medium hidden sm:block">{s.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-16 sm:w-24 h-0.5 mx-2 ${i + 1 < step ? "bg-primary" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Step 1: Basic Details */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Step 1: Basic Details</h2>
              <div className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Full Name <span className="text-destructive">*</span></label>
                    <input type="text" name="fullName" value={basicForm.fullName} onChange={handleBasicChange} required maxLength={100} placeholder="Your full name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Phone <span className="text-destructive">*</span></label>
                    <input type="tel" name="phone" value={basicForm.phone} onChange={handleBasicChange} required maxLength={15} placeholder="+91 XXXXXXXXXX" className={inputClass} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                    <input type="email" name="email" value={basicForm.email} onChange={handleBasicChange} maxLength={255} placeholder="your@email.com" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Course</label>
                    <input type="text" name="course" value={basicForm.course} onChange={handleBasicChange} maxLength={100} placeholder="e.g. B.Tech CSE" className={inputClass} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">College <span className="text-destructive">*</span></label>
                    <input type="text" name="college" value={basicForm.college} onChange={handleBasicChange} required maxLength={150} placeholder="e.g. Quantum University" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Year of Study</label>
                    <select name="year" value={basicForm.year} onChange={handleBasicChange} className={inputClass}>
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="5th Year">5th Year</option>
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Vehicle Type</label>
                    <select name="vehicleType" value={basicForm.vehicleType} onChange={handleBasicChange} className={inputClass}>
                      <option value="">Select Vehicle</option>
                      <option value="Bicycle">Bicycle</option>
                      <option value="Scooty/Bike">Scooty / Bike</option>
                      <option value="On Foot">On Foot</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">City</label>
                    <input type="text" name="city" value={basicForm.city} onChange={handleBasicChange} maxLength={100} placeholder="e.g. Roorkee" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Why do you want to join? (Optional)</label>
                  <textarea name="message" value={basicForm.message} onChange={handleBasicChange} rows={3} maxLength={500} placeholder="Tell us about yourself..." className={`${inputClass} resize-none`} />
                </div>
                <button onClick={submitBasicDetails} disabled={submitting} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors disabled:opacity-50">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  {submitting ? "Saving..." : "Next: KYC Documents"}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: KYC */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Step 2: KYC Documents</h2>
              <div className="bg-card rounded-2xl p-6 md:p-8 shadow-md border border-border space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Aadhaar Number <span className="text-destructive">*</span></label>
                  <input type="text" name="aadhaarNumber" value={kycForm.aadhaarNumber} onChange={handleKycChange} maxLength={12} placeholder="XXXX XXXX XXXX" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Aadhaar Card Photo <span className="text-destructive">*</span></label>
                  <label className={`flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${aadhaarFile ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{aadhaarFile ? aadhaarFile.name : "Click to upload Aadhaar card photo"}</span>
                    <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => e.target.files?.[0] && setAadhaarFile(e.target.files[0])} />
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">PAN Number <span className="text-destructive">*</span></label>
                  <input type="text" name="panNumber" value={kycForm.panNumber} onChange={handleKycChange} maxLength={10} placeholder="ABCDE1234F" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">PAN Card Photo <span className="text-destructive">*</span></label>
                  <label className={`flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${panFile ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{panFile ? panFile.name : "Click to upload PAN card photo"}</span>
                    <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => e.target.files?.[0] && setPanFile(e.target.files[0])} />
                  </label>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-full font-semibold text-foreground hover:bg-secondary transition-colors">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button onClick={submitKycDetails} disabled={submitting} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors disabled:opacity-50">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    {submitting ? "Submitting..." : "Submit KYC"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="bg-card rounded-2xl p-10 shadow-md border border-border">
                <CheckCircle2 className="h-20 w-20 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">KYC Submitted Successfully!</h2>
                <p className="text-muted-foreground mb-2 text-lg">
                  Your documents are now under review by our team.
                </p>
                <div className="bg-secondary/50 rounded-xl p-4 my-6">
                  <p className="text-foreground font-semibold">⏱ Review Time: 24 to 48 hours</p>
                  <p className="text-sm text-muted-foreground mt-1">We'll notify you once your application is approved.</p>
                </div>
                <button onClick={() => navigate("/partner/dashboard")} className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors">
                  Go to Dashboard
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PartnerApply;
