import { motion } from "motion/react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Book Your Free Trial",
      description: "Pick a time that works for you. No commitment, no pressure. Just come see what we're about.",
      image: "https://picsum.photos/seed/booking/600/400"
    },
    {
      number: "02",
      title: "Meet Your Coach",
      description: "We'll discuss your goals, assess your current fitness level, and introduce you to the gym environment.",
      image: "https://picsum.photos/seed/coach/600/400"
    },
    {
      number: "03",
      title: "Start Your Journey",
      description: "Join our beginner-friendly classes where every workout is scaled to your exact abilities.",
      image: "https://picsum.photos/seed/workout/600/400"
    }
  ];

  return (
    <section className="py-24 bg-darker overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How To Get <span className="text-primary">Started</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We've made starting your fitness journey as simple and intimidation-free as possible.
          </p>
        </motion.div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full md:w-1/2 relative"
              >
                <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full opacity-50"></div>
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="relative z-10 w-full rounded-2xl shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -right-6 md:-left-6 md:right-auto bg-dark border border-white/10 w-24 h-24 rounded-full flex items-center justify-center z-20">
                  <span className="text-4xl font-heading font-bold text-primary">{step.number}</span>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-1/2 md:px-12"
              >
                <h3 className="text-3xl font-heading font-bold mb-4">{step.title}</h3>
                <p className="text-xl text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
