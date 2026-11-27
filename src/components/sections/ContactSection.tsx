import React, { useState } from 'react';
import { Mail, Copy, Check, Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';
import { content } from '../../data/content';
import { FadeIn } from '../shared/FadeIn';
import { SectionLabel } from '../shared/SectionLabel';
import { PrimaryButton } from '../shared/Buttons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = content.contactEmail;
  const hasValidEmail = email && email.trim().length > 0 && email.includes('@');

  const handleCopyEmail = () => {
    if (!email) return;
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="connect" className="py-24 md:py-36 bg-[#F2EFE8]">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <FadeIn className="card p-8 md:p-14 text-center">
          
          <SectionLabel className="justify-center mb-4">Inquiries &amp; Dialogue</SectionLabel>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#242321]">
            Let&rsquo;s Connect
          </h2>
          <p className="font-light text-[#85817A] text-sm md:text-base max-w-lg mx-auto leading-relaxed mt-4 mb-8">
            For literary discussions, chess coaching masterclasses, or professional copywriting inquiries, reach out through the verified channels below.
          </p>

          {/* Email Container: Placeholder or Active Mailto/Copy Buttons */}
          <div className="max-w-md mx-auto mb-10">
            {hasValidEmail ? (
              <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#B59A69]/40 shadow-sm flex flex-col items-center gap-4">
                <span className="text-xs uppercase tracking-widest text-[#85817A] font-mono">Official Direct Email</span>
                <span className="font-mono text-sm md:text-base text-[#242321] font-semibold">{email}</span>
                <div className="flex items-center gap-3 mt-2">
                  <PrimaryButton href={`mailto:${email}`}>
                    <span className="flex items-center gap-2">
                      <Mail size={15} />
                      Send Email
                    </span>
                  </PrimaryButton>
                  <button
                    onClick={handleCopyEmail}
                    className="p-3 rounded-full border border-[#242321]/20 hover:border-[#B59A69] text-[#242321] transition-all"
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            ) : (
              /* Clearly marked editable placeholder in content.ts */
              <div className="p-6 rounded-2xl bg-[#FAF8F3] border-2 border-dashed border-[#B59A69] text-center">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#B59A69] font-semibold block mb-2">
                  Direct Email Placeholder
                </span>
                <p className="font-mono text-xs md:text-sm text-[#85817A] bg-[#242321]/5 py-2 px-4 rounded-lg inline-block">
                  your-email@example.com &mdash; to be provided
                </p>
                <p className="text-[11px] text-[#85817A] mt-3">
                  Configured in <code className="text-[#702D36] font-mono">src/data/content.ts</code>. Direct mailto and copy buttons will activate automatically once provided.
                </p>
              </div>
            )}
          </div>

          {/* Social Channels Beneath */}
          <div className="pt-8 border-t border-[#242321]/10 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10">
            <a
              href={content.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs md:text-sm font-medium tracking-wider uppercase text-[#242321] hover:text-[#702D36] transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#242321]/15 group-hover:border-[#B59A69] group-hover:ring-2 group-hover:ring-[#B59A69]/30 flex items-center justify-center text-[#702D36] transition-all">
                <Instagram size={18} />
              </span>
              <span>Instagram</span>
              <ArrowUpRight size={14} className="text-[#85817A]" />
            </a>

            <a
              href={content.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs md:text-sm font-medium tracking-wider uppercase text-[#242321] hover:text-[#702D36] transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#242321]/15 group-hover:border-[#B59A69] group-hover:ring-2 group-hover:ring-[#B59A69]/30 flex items-center justify-center text-[#702D36] transition-all">
                <Linkedin size={18} />
              </span>
              <span>LinkedIn</span>
              <ArrowUpRight size={14} className="text-[#85817A]" />
            </a>

            <a
              href={content.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs md:text-sm font-medium tracking-wider uppercase text-[#242321] hover:text-[#702D36] transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#242321]/15 group-hover:border-[#B59A69] group-hover:ring-2 group-hover:ring-[#B59A69]/30 flex items-center justify-center text-[#702D36] transition-all">
                <Facebook size={18} />
              </span>
              <span>Facebook</span>
              <ArrowUpRight size={14} className="text-[#85817A]" />
            </a>
          </div>

        </FadeIn>
      </div>
    </section>
  );
};
