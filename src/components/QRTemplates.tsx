import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Wifi, Mail, Phone, MapPin, Instagram } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  icon: React.ReactNode;
  example: string;
  description: string;
}

const templates: Template[] = [
  {
    id: 'website',
    name: 'Website',
    icon: <Globe className="w-6 h-6" />,
    example: 'https://yourwebsite.com',
    description: 'Link to your website'
  },
  {
    id: 'wifi',
    name: 'WiFi',
    icon: <Wifi className="w-6 h-6" />,
    example: 'WIFI:T:WPA;S:NetworkName;P:Password;;',
    description: 'WiFi credentials'
  },
  {
    id: 'email',
    name: 'Email',
    icon: <Mail className="w-6 h-6" />,
    example: 'mailto:contact@example.com',
    description: 'Email address'
  },
  {
    id: 'phone',
    name: 'Phone',
    icon: <Phone className="w-6 h-6" />,
    example: 'tel:+1234567890',
    description: 'Phone number'
  },
  {
    id: 'location',
    name: 'Location',
    icon: <MapPin className="w-6 h-6" />,
    example: 'geo:37.7749,-122.4194',
    description: 'GPS coordinates'
  },
  {
    id: 'social',
    name: 'Instagram',
    icon: <Instagram className="w-6 h-6" />,
    example: 'https://instagram.com/username',
    description: 'Social media profile'
  }
];

interface QRTemplatesProps {
  onSelectTemplate: (text: string) => void;
}

export function QRTemplates({ onSelectTemplate }: QRTemplatesProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-900">Quick Templates</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <Card 
            key={template.id} 
            className="p-4 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-purple-500"
            onClick={() => onSelectTemplate(template.example)}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                {template.icon}
              </div>
              <h4 className="font-semibold text-sm">{template.name}</h4>
              <p className="text-xs text-gray-500">{template.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
