import { Heart, Users, Zap, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export function Benefits() {
  const benefits = [
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "Supportive Community",
      description: "You're not just joining a gym; you're joining a family that cheers for your last rep as loud as your first."
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "Expert Coaching",
      description: "Our certified coaches ensure you move safely and effectively, preventing injuries while maximizing results."
    },
    {
      icon: <Zap className="w-10 h-10 text-primary" />,
      title: "More Energy",
      description: "Build stamina that translates to your daily life. Keep up with your kids and crush your workday."
    },
    {
      icon: <Heart className="w-10 h-10 text-primary" />,
      title: "Better Health",
      description: "Improve your cardiovascular health, build lean muscle, and boost your metabolism long-term."
    }
  ];

  return (
    <section className="py-24 bg-dark overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Why Choose <span className="text-primary">Cross Fit?</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We focus on what actually matters: your transformation, your health, and your confidence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-darker p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors group"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
