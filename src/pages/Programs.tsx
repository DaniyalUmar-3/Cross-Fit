import { Button } from "../components/ui/Button";
import { CTASection } from "../components/home/CTASection";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function Programs() {
  const programs = [
    {
      title: "Beginner On-Ramp",
      for: "People new to fitness or CrossFit",
      benefits: [
        "Learn foundational movements safely",
        "Build confidence in a gym setting",
        "Small group focus (max 5 people)",
        "Nutritional basics included"
      ],
      outcome: "You'll graduate feeling confident, safe, and ready to join our regular classes.",
      image: "https://picsum.photos/seed/beginner/800/600"
    },
    {
      title: "Group CrossFit",
      for: "Anyone looking to get fitter, faster, and stronger",
      benefits: [
        "Constantly varied, high-intensity workouts",
        "Scalable to any fitness level",
        "Incredible community support",
        "Expert coaching in every class"
      ],
      outcome: "Improved strength, cardiovascular endurance, and a supportive fitness family.",
      image: "https://picsum.photos/seed/group/800/600"
    },
    {
      title: "Personal Training",
      for: "Those wanting 1-on-1 attention or with specific goals",
      benefits: [
        "Customized workout programming",
        "Flexible scheduling",
        "Rehab and injury prevention focus",
        "Accelerated results"
      ],
      outcome: "Hit your specific goals faster with a program designed exclusively for you.",
      image: "https://picsum.photos/seed/pt/800/600"
    },
    {
      title: "Nutrition Coaching",
      for: "Anyone looking to maximize their results and improve their health",
      benefits: [
        "Personalized macro and meal plans",
        "Weekly check-ins and accountability",
        "Education on sustainable eating habits",
        "Support for weight loss or muscle gain"
      ],
      outcome: "Fuel your body correctly, lose fat, and build a healthy relationship with food.",
      image: "https://picsum.photos/seed/nutrition/800/600"
    }
  ];

  return (
    <main className="pt-24">
      <section className="py-20 bg-darker overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our <span className="text-primary">Programs</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Whether you're starting from scratch or looking to break through a plateau, we have a path for you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-dark overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-24">
            {programs.map((program, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="w-full lg:w-1/2"
                >
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="w-full lg:w-1/2 lg:px-8"
                >
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{program.title}</h2>
                  
                  <div className="mb-6 p-4 bg-white/5 rounded-lg border border-white/10">
                    <span className="text-primary font-bold uppercase tracking-wider text-sm block mb-1">Who it's for:</span>
                    <p className="text-white">{program.for}</p>
                  </div>

                  <h3 className="text-xl font-bold mb-4">What you get:</h3>
                  <ul className="space-y-3 mb-8">
                    {program.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-8">
                    <span className="text-primary font-bold uppercase tracking-wider text-sm block mb-1">The Outcome:</span>
                    <p className="text-lg text-gray-300 italic">"{program.outcome}"</p>
                  </div>

                  <Button href="/free-trial" size="lg">
                    Start This Program
                  </Button>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
