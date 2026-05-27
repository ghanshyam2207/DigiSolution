import { useState, useEffect } from 'react';
import { X, Send, CheckCircle, AlertCircle, Mail, Phone, User, MessageSquare, Briefcase } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Web3Forms Access Key:
  // To send mail directly to amanpawar4409@gmail.com, please generate a free access key at https://web3forms.com/
  // and paste it here:
  const WEB3FORMS_ACCESS_KEY = "e2c3b8a1-2d7c-47ff-b631-9f93618df32f"; // Placeholder or User's actual key. We instruct them to replace it if needed.

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    const formData = new FormData(e.target);
    
    // Add the Web3Forms access key
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New Lead from DigiSolution Website");
    formData.append("from_name", "DigiSolution Landing Page");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        e.target.reset();
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please check your credentials.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark backdrop with blur */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl transition-all duration-300 glow-cyan">
        
        {/* Glow Line at top */}
        <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600" />
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400 p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          {submitStatus === 'success' ? (
            <div className="flex flex-col items-center justify-center py-10 text-center animate-float">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">Message Sent Successfully!</h3>
              <p className="text-slate-400 max-w-sm">
                Thank you for reaching out. We will connect with you at <span className="text-cyan-400 font-medium">amanpawar4409@gmail.com</span> shortly to discuss your project.
              </p>
              <button
                onClick={onClose}
                className="mt-8 px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-all duration-300 font-medium"
              >
                Close Window
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  Get in Touch
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-100 mt-3 tracking-tight">
                  Let's Accelerate Your Growth
                </h3>
                <p className="text-slate-400 text-sm mt-2">
                  Share your ideas or business goals. We'll customize a digital blueprint for your company.
                </p>
              </div>

              {submitStatus === 'error' && (
                <div className="flex items-center gap-3 p-4 mb-5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <div>
                    <span className="font-semibold">Submission failed:</span> {errorMessage}
                    <p className="text-xs text-rose-400/80 mt-0.5">Please ensure your Web3Forms access key is active.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honey pot for spam prevention */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="text" 
                        name="name" 
                        required 
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone field */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="tel" 
                        name="phone" 
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Service interest dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Service Required</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <select 
                        name="service" 
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="" disabled selected className="bg-slate-950 text-slate-500">Select Service</option>
                        <option value="Business Development" className="bg-slate-900 text-slate-200">Business Development</option>
                        <option value="Paid Ads Campaigns" className="bg-slate-900 text-slate-200">Paid Ads Campaigns</option>
                        <option value="SEO Optimization" className="bg-slate-900 text-slate-200">SEO Optimization</option>
                        <option value="App & Web Design" className="bg-slate-900 text-slate-200">App & Web Design</option>
                        <option value="Template Design" className="bg-slate-900 text-slate-200">Template Design</option>
                      </select>
                      <div className="absolute right-3.5 top-4 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-500 w-0 h-0" />
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Project Details</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <textarea 
                      name="message" 
                      rows="3" 
                      required 
                      placeholder="Tell us about your business goals and what you need help with..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all duration-300 resize-none"
                    />
                  </div>
                </div>

                {/* Info Text about Access Key */}
                <p className="text-[10px] text-slate-500 leading-normal">
                  * Note: Submissions are forwarded to <span className="text-slate-400 font-medium">amanpawar4409@gmail.com</span> via Web3Forms. Make sure your Web3Forms Access Key is active.
                </p>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 text-slate-50 hover:from-cyan-400 hover:to-indigo-500 transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-slate-100 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Consultation Request
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
