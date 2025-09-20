import React from 'react';

import liveTracking from '/src/assets/live-tracking.png';
import safeDelivery from '/src/assets/safe-delivery.png';
import callCenter from '/src/assets/call.png';

const services = [
  {
    icon: liveTracking,
    title: 'Live Parcel Tracking',
    description:
      'Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment journey and get relevant status updates for complete peace of mind.',
  },
  {
    icon: safeDelivery,
    title: '100% Safe Delivery',
    description:
      'We ensure your parcel reaches safely and securely. All items are delivered securely to their destination. Our reliable process guarantees no loss or damage to the delivery every time.',
  },
  {
    icon: callCenter,
    title: '24/7 Call Center Support',
    description:
      'Our dedicated support team is accessible around the clock to assist you with any questions, updates, or delivery issues.',
  },
];

const ServiceHighlights = () => {
  return (
    <section  className="py-16 px-6 max-w-6xl mx-auto border-y border-gray-300 my-10 border-dashed">
      <div className="max-w-full mx-auto flex flex-col gap-6">
        {services.map((service, idx) => (
            
          <div data-aos="fade-left"
            data-aos-delay={idx * 100}
            key={idx}
            className="p-12 bg-white rounded-lg shadow-md hover:shadow-lg
             transition flex gap-8"
          >
            <img
              src={service.icon}
              alt={service.title}
              className="w-20 h-20 mx-auto mb-4 object-contain"
            />
            <div className="flex-1 border-l border-gray-300 pl-6 border-dashed">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceHighlights;
