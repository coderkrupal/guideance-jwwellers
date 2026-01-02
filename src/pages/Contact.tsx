import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().min(10, 'Please enter a valid phone number').max(15, 'Phone number is too long'),
  subject: z.string().trim().min(1, 'Subject is required').max(200, 'Subject must be less than 200 characters'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000, 'Message must be less than 1000 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const faqs = [
  {
    question: 'What is 1-gram gold jewelry?',
    answer: 'Our 1-gram gold jewelry features a thick layer of real gold coating over a durable base metal. This gives you the look and feel of solid gold at a fraction of the price, with excellent durability for everyday wear.',
  },
  {
    question: 'How do I care for my jewelry?',
    answer: 'Keep your jewelry away from water, perfumes, and chemicals. Store pieces separately in a soft pouch or jewelry box. Clean gently with a soft, dry cloth. Avoid wearing during physical activities or while sleeping.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 7-day return policy for unused items in original packaging. Custom or personalized pieces are non-returnable. Please contact our support team to initiate a return.',
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Currently, we ship within India only. International shipping will be available soon. Subscribe to our newsletter to be notified when we expand our shipping destinations.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery takes 5-7 business days across India. Metro cities may receive orders in 3-5 days. Express shipping options are available at checkout for faster delivery.',
  },
  {
    question: 'Can I customize a piece?',
    answer: 'Yes! We offer customization on select pieces including engravings and size adjustments. Contact us with your requirements, and our design team will assist you with the options available.',
  },
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    
    toast({
      title: 'Message Sent!',
      description: 'Thank you for reaching out. We will get back to you within 24 hours.',
    });
    reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Lumière Jewels</title>
        <meta name="description" content="Get in touch with Lumière Jewels. Visit our store, call us, or send a message. We are here to help with all your jewelry needs." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background pt-24">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-primary font-elegant tracking-[0.3em] uppercase text-sm mb-4 block">
                Get in Touch
              </span>
              <h1 className="font-display text-5xl md:text-6xl text-foreground mb-6">
                Contact Us
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                Have questions about our jewelry or need assistance? We are here to help 
                you find the perfect piece for every occasion.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: MapPin,
                  title: 'Visit Us',
                  lines: ['123 Jewelry Lane', 'Karol Bagh, New Delhi', 'India - 110005'],
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  lines: ['+91 98765 43210', '+91 11 2345 6789', 'Mon-Sat: 10AM-8PM'],
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  lines: ['hello@lumiere.com', 'support@lumiere.com', 'Response within 24hrs'],
                },
                {
                  icon: Clock,
                  title: 'Business Hours',
                  lines: ['Monday - Saturday', '10:00 AM - 8:00 PM', 'Sunday: Closed'],
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-3">{item.title}</h3>
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-muted-foreground text-sm">
                      {line}
                    </p>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-12 lg:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-3xl text-foreground mb-2">Send a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we will get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        {...register('name')}
                        placeholder="Your name"
                        className={errors.name ? 'border-destructive' : ''}
                      />
                      {errors.name && (
                        <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        {...register('email')}
                        type="email"
                        placeholder="your@email.com"
                        className={errors.email ? 'border-destructive' : ''}
                      />
                      {errors.email && (
                        <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        {...register('phone')}
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={errors.phone ? 'border-destructive' : ''}
                      />
                      {errors.phone && (
                        <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Subject *
                      </label>
                      <Input
                        {...register('subject')}
                        placeholder="How can we help?"
                        className={errors.subject ? 'border-destructive' : ''}
                      />
                      {errors.subject && (
                        <p className="text-destructive text-sm mt-1">{errors.subject.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      {...register('message')}
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                      className={errors.message ? 'border-destructive' : ''}
                    />
                    {errors.message && (
                      <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>

              {/* Store Location */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-3xl text-foreground mb-2">Our Store</h2>
                <p className="text-muted-foreground mb-8">
                  Visit our flagship store in New Delhi for a personalized jewelry experience.
                </p>

                {/* Map Placeholder */}
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-6 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5899768716714!2d77.19068437547!3d28.6447385756437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcdee88e47393c3f1!2sKarol%20Bagh%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1703123456789!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lumière Jewels Store Location"
                  />
                </div>

                {/* Store Details */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-display text-xl text-foreground mb-4">Flagship Store</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-foreground font-medium">Address</p>
                        <p className="text-muted-foreground text-sm">
                          123 Jewelry Lane, Karol Bagh, New Delhi - 110005
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-foreground font-medium">Hours</p>
                        <p className="text-muted-foreground text-sm">
                          Mon - Sat: 10:00 AM - 8:00 PM
                        </p>
                        <p className="text-muted-foreground text-sm">Sunday: Closed</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-foreground font-medium">Phone</p>
                        <p className="text-muted-foreground text-sm">+91 98765 43210</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                Help Center
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Find answers to common questions about our products, shipping, and more.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
