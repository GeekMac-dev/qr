import React from 'react';
import { QRGenerator } from './QRGenerator';
import { FeaturesSection } from './FeaturesSection';
import { UseCasesSection } from './UseCasesSection';
import { TipsSection } from './TipsSection';
import { QrCode, Sparkles, Zap } from 'lucide-react';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931185572_fcc8ba54.webp" alt="Hero" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <QrCode className="w-16 h-16" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">QR Code Generator Pro</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Create custom QR codes with your logo in seconds. Free, fast, and professional quality.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Sparkles className="w-5 h-5" /><span>Custom Logo Support</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Zap className="w-5 h-5" /><span>Instant Download</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <QrCode className="w-5 h-5" /><span>High Resolution</span>
            </div>
          </div>
        </div>
      </div>
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Create Your QR Code</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            Enter your URL or text, customize colors, upload your logo, and download your QR code instantly.
          </p>
        </div>
        <QRGenerator />
      </div>
      <FeaturesSection />
      <UseCasesSection />
      <TipsSection />
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <QrCode className="w-8 h-8" />
                <h3 className="text-xl font-bold">QR Generator Pro</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Create professional QR codes with custom branding in seconds.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Custom Logo Upload</li><li>Color Customization</li><li>High Resolution Export</li>
                <li>Error Correction</li><li>Multiple Templates</li><li>History Tracking</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Use Cases</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Business Cards</li><li>Marketing Materials</li><li>Product Packaging</li>
                <li>Event Tickets</li><li>Social Media</li><li>Shipping Labels</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 QR Generator Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
