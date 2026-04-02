import { CTASection } from "../components/home/CTASection";
import { motion } from "motion/react";

export function About() {
  const coaches = [
    {
      name: "Marcus Johnson",
      role: "Head Coach & Founder",
      bio: "Marcus started Cross Fit to create a space where anyone, regardless of their fitness level, could feel welcome. With 10 years of experience, he specializes in helping beginners build a solid foundation.",
      image: "https://picsum.photos/seed/marcus/400/500"
    },
    {
      name: "Sarah Chen",
      role: "Lead Programmer & Coach",
      bio: "Sarah is passionate about functional movement and nutrition. She believes fitness should enhance your life outside the gym, not consume it.",
      image: "https://picsum.photos/seed/sarah-coach/400/500"
    },
    {
      name: "Mike Rodriguez",
      role: "Strength & Conditioning Coach",
      bio: "Mike's energy is contagious. He's known for his supportive coaching style and his ability to help members push past their mental barriers.",
      image: "https://picsum.photos/seed/mike/400/500"
    }
  ];

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-darker overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our <span className="text-primary">Story</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              We didn't build this gym for elite athletes. We built it for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-dark overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/2"
            >
              <img 
                src="https://picsum.photos/seed/gym-community/800/600" 
                alt="Gym Community" 
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Fitness Without The <span className="text-primary">Ego</span></h2>
              <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                <p>
                  Cross Fit was born out of frustration with the traditional gym model. We saw too many people feeling intimidated, lost, and unsupported in big box gyms.
                </p>
                <p>
                  Our mission is simple: to provide world-class coaching in an environment where everyone knows your name. We believe that fitness is for everyone, whether you're a busy parent, a stressed professional, or someone who hasn't worked out in years.
                </p>
                <p>
                  We focus on functional movements that make you stronger for everyday life. No mirrors, no judgment, just hard work and a community that has your back.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section className="py-24 bg-darker overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Meet Your <span className="text-primary">Coaches</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Real people who care about your progress.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {coaches.map((coach, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-dark rounded-2xl overflow-hidden border border-white/5"
              >
                <img 
                  src={coach.image} 
                  alt={coach.name} 
                  className="w-full h-80 object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-1">{coach.name}</h3>
                  <p className="text-primary font-medium mb-4">{coach.role}</p>
                  <p className="text-gray-400 leading-relaxed">{coach.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
