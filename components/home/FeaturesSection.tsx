import React from 'react';
import { Truck, Clock, DollarSign } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Truck size={48} className="text-gray-700" />,
      title: "QUICK AND ONTIME DELIVERY",
      description: "Get faster delivery after placing your order"
    },
    {
      icon: <Clock size={48} className="text-gray-700" />,
      title: "24/7 CUSTOMER SUPPORT",
      description: "We're here to help anytime, day or night"
    },
    {
      icon: <DollarSign size={48} className="text-gray-700" />,
      title: "GET YOUR MONEY BACK",
      description: "We'll return your money back within 30 days"
    }
  ];

  return (
    <section className=" section-padding-x section-padding-y ">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              {/* Icon */}
              <div className="flex-shrink-0 p-3 bg-white rounded-lg shadow-sm">
                {feature.icon}
              </div>
              
              {/* Content */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;