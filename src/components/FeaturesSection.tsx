import { Zap, Palette, Download, Shield, Smartphone, Layers } from 'lucide-react';
import { Card } from '@/components/ui/card';

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Instant Generation',
    description: 'Create QR codes in real-time as you type. No waiting, no delays.'
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Full Customization',
    description: 'Choose colors, sizes, and error correction levels to match your brand.'
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: 'Logo Integration',
    description: 'Add your logo or image to the center of the QR code for branding.'
  },
  {
    icon: <Download className="w-8 h-8" />,
    title: 'High Resolution',
    description: 'Download QR codes up to 800x800px, perfect for print and digital.'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Error Correction',
    description: 'Advanced error correction ensures your QR codes work even if damaged.'
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Universal Scanning',
    description: 'Works with all QR code scanners and smartphone cameras.'
  }
];

export function FeaturesSection() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create professional QR codes for any purpose
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-purple-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
