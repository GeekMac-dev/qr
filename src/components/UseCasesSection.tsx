import { Card } from '@/components/ui/card';
import { ShoppingBag, Briefcase, Ticket, Package, FileText, Users } from 'lucide-react';

const useCases = [
  {
    icon: <Briefcase className="w-10 h-10" />,
    title: 'Business Cards',
    description: 'Add QR codes to business cards for instant contact sharing',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931186363_96477087.webp'
  },
  {
    icon: <ShoppingBag className="w-10 h-10" />,
    title: 'Product Packaging',
    description: 'Link to product information, manuals, or promotional content',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931188057_4e933868.webp'
  },
  {
    icon: <Ticket className="w-10 h-10" />,
    title: 'Event Tickets',
    description: 'Create scannable tickets for events, concerts, and conferences',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931189765_d9a07e6a.webp'
  },
  {
    icon: <Package className="w-10 h-10" />,
    title: 'Shipping Labels',
    description: 'Track packages and shipments with QR-encoded information',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931186363_96477087.webp'
  },
  {
    icon: <FileText className="w-10 h-10" />,
    title: 'Marketing Materials',
    description: 'Drive traffic to landing pages, promotions, and campaigns',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931188057_4e933868.webp'
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: 'Social Media',
    description: 'Link to profiles, pages, and social media campaigns',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f5ad4862a369cea13f2a48_1760931189765_d9a07e6a.webp'
  }
];

export function UseCasesSection() {
  return (
    <div className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Perfect For Every Use Case
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From business to marketing, our QR codes work everywhere
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
                <img 
                  src={useCase.image} 
                  alt={useCase.title}
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="p-6">
                <div className="text-purple-600 mb-3">
                  {useCase.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {useCase.title}
                </h3>
                <p className="text-gray-600">
                  {useCase.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
