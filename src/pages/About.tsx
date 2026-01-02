import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Heart, Award, Gem, Users, Sparkles, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';

const values = [
  {
    icon: Gem,
    title: 'Quality Craftsmanship',
    description: 'Every piece is meticulously crafted by skilled artisans using premium materials and traditional techniques.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We go above and beyond to ensure you have a delightful experience.',
  },
  {
    icon: Shield,
    title: 'Authenticity Guaranteed',
    description: 'We stand behind every piece we sell with quality certifications and transparent sourcing.',
  },
  {
    icon: Award,
    title: 'Timeless Design',
    description: 'Our designs blend traditional elegance with contemporary aesthetics for pieces that never go out of style.',
  },
];

const team = [
  {
    name: 'Priya Sharma',
    role: 'Founder & Creative Director',
    bio: 'With 15 years in jewelry design, Priya founded Lumière to make luxury accessible to everyone.',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Master Craftsman',
    bio: 'A third-generation goldsmith, Rajesh brings decades of expertise to every piece we create.',
  },
  {
    name: 'Anita Desai',
    role: 'Head of Design',
    bio: 'Anita combines traditional motifs with modern trends to create our signature collections.',
  },
  {
    name: 'Vikram Mehta',
    role: 'Customer Experience Lead',
    bio: 'Vikram ensures every customer receives personalized attention and exceptional service.',
  },
];

const milestones = [
  { year: '2018', event: 'Lumière founded in New Delhi' },
  { year: '2019', event: 'Launched online store' },
  { year: '2020', event: 'Reached 10,000+ happy customers' },
  { year: '2022', event: 'Expanded to 50+ cities across India' },
  { year: '2024', event: 'Celebrating 50,000+ pieces sold' },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Our Story | Lumière Jewels</title>
        <meta name="description" content="Learn about Lumière Jewels - our story, values, and the passionate team behind our premium 1-gram gold jewelry. Crafting elegance since 2018." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background pt-24">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="text-primary font-elegant tracking-[0.3em] uppercase text-sm mb-4 block">
                Our Story
              </span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground mb-6">
                About Lumière
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                Where tradition meets contemporary elegance. We believe everyone deserves 
                to shine with beautiful jewelry that does not break the bank.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                  Since 2018
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
                  Our Journey
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Lumière was born from a simple yet powerful idea: luxury jewelry should be 
                    accessible to everyone. Our founder, Priya Sharma, grew up surrounded by 
                    the rich traditions of Indian jewelry-making, watching her grandmother 
                    treasure pieces passed down through generations.
                  </p>
                  <p>
                    She noticed that many people admired beautiful jewelry but found it beyond 
                    their reach. This inspired her to create Lumière – a brand that offers the 
                    beauty and elegance of fine jewelry through innovative 1-gram gold coating 
                    techniques, making luxury affordable without compromising on quality.
                  </p>
                  <p>
                    Today, we have served over 50,000 happy customers across India, helping 
                    them celebrate life's precious moments with jewelry that tells their unique 
                    story. Every piece we create carries our commitment to excellence, 
                    authenticity, and the joy of adorning oneself with something truly special.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                  <img
                    src={hero1}
                    alt="Lumière Jewelry Workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden border-4 border-background shadow-xl hidden md:block">
                  <img
                    src={hero2}
                    alt="Jewelry Crafting"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                What We Stand For
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground">
                These principles guide everything we do, from design to delivery.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                Our Milestones
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">
                The Lumière Timeline
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center gap-6 mb-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                      <span className="font-display text-2xl text-primary">{milestone.year}</span>
                      <p className="text-foreground mt-1">{milestone.event}</p>
                    </div>
                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full ring-4 ring-background" />
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-primary font-elegant tracking-[0.2em] uppercase text-sm mb-3 block">
                The People Behind Lumière
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                Meet Our Team
              </h2>
              <p className="text-muted-foreground">
                Passionate individuals dedicated to bringing you the finest jewelry.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
                Ready to Find Your Perfect Piece?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Explore our collections and discover jewelry that speaks to your style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/shop"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Shop Now
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
