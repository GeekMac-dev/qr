import { Card } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const tips = [
  {
    icon: <CheckCircle2 className="w-6 h-6 text-green-600" />,
    title: 'Test Before Printing',
    description: 'Always test your QR code with multiple devices and apps before printing or distributing.',
    type: 'success'
  },
  {
    icon: <Info className="w-6 h-6 text-blue-600" />,
    title: 'Optimal Size',
    description: 'For print, QR codes should be at least 2cm x 2cm. For digital use, 300x300px minimum.',
    type: 'info'
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-green-600" />,
    title: 'High Contrast',
    description: 'Use dark colors on light backgrounds for best scanning results. Avoid low contrast combinations.',
    type: 'success'
  },
  {
    icon: <AlertCircle className="w-6 h-6 text-amber-600" />,
    title: 'Logo Size Matters',
    description: 'Keep logos under 30% of QR code size. Larger logos may prevent scanning.',
    type: 'warning'
  },
  {
    icon: <Info className="w-6 h-6 text-blue-600" />,
    title: 'Error Correction',
    description: 'Use higher error correction (H) when adding logos or if QR code may get damaged.',
    type: 'info'
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-green-600" />,
    title: 'Short URLs Work Best',
    description: 'Shorter URLs create simpler QR codes that are easier to scan. Use URL shorteners if needed.',
    type: 'success'
  }
];

export function TipsSection() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Best Practices & Tips
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow these guidelines to create QR codes that work perfectly every time
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {tip.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {tip.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
