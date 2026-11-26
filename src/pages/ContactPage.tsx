import React from 'react';
import { NavPage } from '../types';
import { ContactForm } from '../components/common/ContactForm';
import { 
  Mail, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Clock, 
  CheckCircle2
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: NavPage) => void;
  initialServiceInterest?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, initialServiceInterest }) => {
  return (
    <div className="w-full pt-28 pb-20 select-none bg-[#EAF1F8] min-h-screen">
      
      {/* Main Simplified Contact Section: Clean Form & Contact Info */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
            
            {/* Left: Clean Professional Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm initialServiceInterest={initialServiceInterest} />
            </div>

            {/* Right: Clean, Direct Contact Information Card (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B58A6] block mb-1">
                    Direct Channels
                  </span>
                  <h3 className="text-xl font-extrabold text-[#12457F]">
                    Reach Our Team
                  </h3>
                </div>

                <div className="space-y-4 text-xs text-[#4A607A]">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF1F8] border border-[#C8D7E8] text-[#1B58A6] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#12457F] block">Inquiries Email</span>
                      <a href="mailto:inquiries@amizenttech.com" className="text-[#1B58A6] hover:underline font-medium">
                        inquiries@amizenttech.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF1F8] border border-[#C8D7E8] text-[#1B58A6] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#12457F] block">Admissions &amp; Sales</span>
                      <span className="font-medium text-slate-700">+1 (800) AMIZENT / +91 98765 43210</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF1F8] border border-[#C8D7E8] text-[#1B58A6] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#12457F] block">Advisory Hours</span>
                      <span className="font-medium text-slate-700">Monday – Saturday: 9:00 AM – 7:00 PM IST</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF1F8] border border-[#C8D7E8] text-[#1B58A6] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-[#12457F] block">Office Hubs</span>
                      <span className="font-medium text-slate-700">Silicon Valley, CA &amp; Pune, India</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C8D7E8]/70 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#12457F]">
                    <ShieldCheck className="w-4 h-4 text-[#1B58A6]" />
                    <span>Confidentiality &amp; NDA Assured</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#12457F]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Free 1-on-1 career &amp; curriculum counseling</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
