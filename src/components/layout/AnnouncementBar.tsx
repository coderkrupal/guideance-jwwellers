import { Sparkles, Truck, CreditCard, Gift } from 'lucide-react';

const announcements = [
  { icon: Sparkles, text: 'Festival Sale - Up to 40% Off' },
  { icon: Truck, text: 'Free Shipping on Orders Above ₹1999' },
  { icon: CreditCard, text: 'Cash on Delivery Available' },
  { icon: Gift, text: 'Free Gift Wrapping on All Orders' },
];

const AnnouncementBar = () => {
  return (
    <div
      className="
    fixed top-0 left-0 w-full
    bg-foreground text-background
    py-2.5 overflow-hidden
    z-[60]
  "
    >
      <div className="animate-marquee flex whitespace-nowrap">
        {[...announcements, ...announcements].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-2 mx-8 font-elegant text-sm tracking-wider"
          >
            <item.icon className="w-4 h-4 text-gold" />
            <span>{item.text}</span>
            <span className="mx-6 text-gold">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
