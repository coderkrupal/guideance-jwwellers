import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FestivalSaleSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date to 7 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);

    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="py-20 lg:py-28 bg-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="luxury-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-2 border border-gold text-gold font-elegant tracking-[0.3em] uppercase text-sm">
              Limited Time Offer
            </span>
          </motion.div>

          {/* Title */}
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-background mb-4">
            Festival <span className="text-gold">Sale</span>
          </h2>
          <p className="font-elegant text-xl text-background/70 mb-8 max-w-xl mx-auto">
            Celebrate the season with up to 40% off on our exclusive collection
          </p>

          {/* Countdown */}
          <div className="flex justify-center gap-4 md:gap-8 mb-10">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 border border-gold/30 flex items-center justify-center mb-2 bg-gold/5">
                  <span className="font-serif text-2xl md:text-3xl lg:text-4xl text-gold">
                    {unit.value.toString().padStart(2, '0')}
                  </span>
                </div>
                <p className="font-elegant text-xs md:text-sm text-background/50 tracking-wider uppercase">
                  {unit.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/shop?sale=true"
              className="luxury-button bg-gold text-foreground hover:bg-gold-light transition-colors duration-300 animate-pulse-gold"
            >
              Shop the Sale
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FestivalSaleSection;
