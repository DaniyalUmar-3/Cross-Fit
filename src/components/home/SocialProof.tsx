import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function SocialProof() {
  const testimonials = [
    {
      quote: "I was terrified of walking into a CrossFit gym. The coaches here made me feel welcome instantly. I've lost 20lbs and never felt stronger.",
      author: "Sarah M.",
      role: "Working Mom",
      image: "https://picsum.photos/seed/sarah/150/150"
    },
    {
      quote: "As a busy professional, I needed a workout that was efficient. The 45-minute classes fit perfectly into my schedule, and the results are undeniable.",
      author: "David T.",
      role: "Software Engineer",
      image: "https://picsum.photos/seed/david/150/150"
    },
    {
      quote: "I hadn't worked out in 5 years. The beginner program scaled everything to my level. Now I'm doing things I never thought possible.",
      author: "Elena R.",
      role: "Teacher",
      image: "https://picsum.photos/seed/elena/150/150"
    }
  ];

  return (
    <section className="py-20 bg-dark overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Real People. <span className="text-primary">Real Results.</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Don't just take our word for it. See what our community has to say about their transformations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-darker p-8 rounded-2xl border border-white/5 relative"
            >
              <div className="absolute -top-4 -left-4 text-6xl text-primary/20 font-serif">"</div>
              <p className="text-gray-300 mb-6 relative z-10 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author} 
                  className="w-14 h-14 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-gray-400"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-primary w-6 h-6" />
            <span className="font-medium">Certified Coaches</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-primary w-6 h-6" />
            <span className="font-medium">Beginner Friendly</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-primary w-6 h-6" />
            <span className="font-medium">No Long-Term Contracts</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
