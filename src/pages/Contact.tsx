import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, Clock, ShieldCheck } from 'lucide-react';

export const Contact: React.FC = () => {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    showToast('Message sent! Our support team will reply within 2 business hours.', 'success');
    setFormData({ name: '', email: '', subject: 'general', message: '' });
  };

  const faqs = [
    {
      q: 'How does furniture delivery & assembly work?',
      a: 'We schedule a 2-hour white-glove window. Our delivery team unboxes, builds, and positions your items in your room of choice, then removes all packaging material.'
    },
    {
      q: 'What happens if I accidentally stain or scratch an item?',
      a: 'Normal minor wear and tear is fully covered. For added peace of mind, our optional $8/mo Damage Protection covers spills, tears, and pet scratches with zero deductible.'
    },
    {
      q: 'Can I purchase the furniture if I fall in love with it?',
      a: 'Yes! 100% of your net rental payments apply towards purchasing the item anytime during your rental term.'
    },
    {
      q: 'How do I return or swap my furniture at the end of my term?',
      a: 'Simply log into your Nordic Rent dashboard and click "Request Swap" or "Schedule Return". Our team will pick up the items free of charge.'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      <Breadcrumb items={[{ label: 'Contact & Support' }]} />

      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
          We're Here to Help
        </span>
        <h1 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
          Get in Touch with Nordic Concierge
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500">
          Have questions about subscription terms, white-glove delivery, or custom corporate rentals? Send us a message or call our support line.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#181b1b] rounded-3xl p-6 sm:p-8 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-6">
          <h3 className="font-serif-heading font-bold text-xl text-[#171919] dark:text-white">
            Send Us a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Elena Andersson"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="elena@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                Topic / Subject
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
              >
                <option value="general">General Inquiry / Rental Advice</option>
                <option value="delivery">Delivery & Assembly Schedule</option>
                <option value="swap">Furniture Swap or Return</option>
                <option value="b2b">Corporate / Office Staging Rentals</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1">
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="How can we assist your living room setup today?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#059669] transition flex items-center justify-center gap-2"
            >
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-[#181b1b] rounded-3xl p-6 sm:p-8 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-6">
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Direct Contact
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#171919] dark:text-white">Call Center</h4>
                  <p className="text-zinc-500">+46 8 123 4567 • Mon-Sat (8am - 8pm CET)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#171919] dark:text-white">Email Concierge</h4>
                  <p className="text-[#10B981] font-semibold">support@nordicrent.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#171919] dark:text-white">Stockholm HQ & Showroom</h4>
                  <p className="text-zinc-500">Birger Jarlsgatan 18, 111 45 Stockholm, Sweden</p>
                </div>
              </div>
            </div>
          </div>

          {/* Styled Map Graphic Card */}
          <div className="relative h-48 rounded-3xl overflow-hidden bg-[#171919] border border-zinc-800 flex items-center justify-center p-6 text-center text-white">
            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80')` }} />
            <div className="relative z-10 space-y-1">
              <MapPin className="w-8 h-8 text-[#10B981] mx-auto animate-bounce" />
              <h4 className="font-serif-heading font-bold text-base">Visit Our Nordic Showroom</h4>
              <p className="text-[11px] text-zinc-300">Test comfort, touch textures, and speak with interior stylists in person.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white dark:bg-[#181b1b] rounded-3xl p-6 sm:p-10 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Got Questions?
          </span>
          <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#171919] dark:text-white">
            Frequently Asked Rental Questions
          </h2>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 flex justify-between items-center text-left text-xs font-bold text-[#171919] dark:text-white bg-[#f0eee9]/40 dark:bg-zinc-900/60 hover:bg-[#f0eee9] transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="p-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-[#e4e2dd] dark:border-zinc-800">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
