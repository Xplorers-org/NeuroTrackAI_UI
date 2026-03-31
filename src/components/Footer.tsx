import React from 'react';
import { BrainCircuitIcon } from 'lucide-react';
export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/50 backdrop-blur-lg py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <BrainCircuitIcon className="w-5 h-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-400 tracking-tight">
            NeuroTrack AI
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-gray-300 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-gray-300 transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} NeuroTrack AI. All rights reserved.
        </div>
      </div>
    </footer>);

}