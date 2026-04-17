import { Link } from 'react-router-dom';
import { Globe, Twitter, Linkedin, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="mb-6 flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#0F172A]">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <span className="text-[20px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#0F172A]">Nexus</span>
            </Link>
            <p className="mb-6 text-[16px] leading-[1.6] text-[#64748B]">
              The premier discovery engine for enterprise-grade digital solutions and professional services.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-slate-400 transition-colors hover:text-[#2563EB]">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 transition-colors hover:text-[#2563EB]">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 transition-colors hover:text-[#2563EB]">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-[14px] font-medium uppercase tracking-[0.01em] text-[#0F172A]">Marketplace</h4>
            <ul className="space-y-4">
              <li><Link to="/browse" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">All Listings</Link></li>
              <li><Link to="/marketplace/services" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Services</Link></li>
              <li><Link to="/marketplace/software" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Software</Link></li>
              <li><Link to="/marketplace/hardware" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Hardware</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-[14px] font-medium uppercase tracking-[0.01em] text-[#0F172A]">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">About Us</a></li>
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Careers</a></li>
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Partners</a></li>
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-[14px] font-medium uppercase tracking-[0.01em] text-[#0F172A]">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Privacy Policy</a></li>
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Terms of Service</a></li>
              <li><a href="#" className="text-[16px] leading-[1.6] text-[#64748B] transition-colors hover:text-[#2563EB]">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-slate-200 pt-8 md:flex-row">
          <p className="mb-4 text-[14px] font-medium leading-[1.4] tracking-[0.01em] text-slate-400 md:mb-0">
            © {new Date().getFullYear()} Nexus Solutions Marketplace. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-[14px] font-medium leading-[1.4] tracking-[0.01em] text-slate-400">
              <Globe className="mr-1 h-3 w-3" /> English (US)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
