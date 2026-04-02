import { Button } from "../components/ui/Button";
import { CTASection } from "../components/home/CTASection";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function Pricing() {
  const plans = [
    {
      name: "2x a Week",
      price: "135",
      description: "Perfect for beginners or those supplementing other sports.",
      features: [
        "2 Group Classes per week",
        "Access to Open Gym",
        "Monthly Goal Setting Session",
        "No Long-Term Contract"
      ],
      popular: false
    },
    {
      name: "Unlimited",
      price: "185",
      description: "Our most popular plan for maximum results and community.",
      features: [
        "Unlimited Group Classes",
        "Unlimited Open Gym",
        "Nutrition Guidelines",
        "Monthly Goal Setting Session",
        "No Long-Term Contract"
      ],
      popular: true
    },
    {
      name: "Personal Training",
      price: "350+",
      description: "Customized 1-on-1 coaching tailored to your exact needs.",
      features: [
        "Customized Programming",
        "Flexible Scheduling",
        "Nutrition Coaching Included",
        "Direct Coach Access",
        "No Long-Term Contract"
      ],
      popular: false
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
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Simple, Transparent <span className="text-primary">Pricing</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              No hidden fees. No long-term contracts. Just an investment in your health.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative bg-dark rounded-2xl p-8 border ${plan.popular ? 'border-primary shadow-[0_0_30px_rgba(230,57,70,0.2)]' : 'border-white/10'} flex flex-col`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-heading font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-6 min-h-[48px]">{plan.description}</p>
                
                <div className="mb-8">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  href="/free-trial" 
                  variant={plan.popular ? "primary" : "outline"} 
                  className="w-full"
                >
                  Choose Plan
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-gray-400 text-lg">
              Not sure which plan is right for you? <br className="md:hidden" />
              <a href="/free-trial" className="text-primary hover:underline font-bold">Try a free class first</a> and we'll help you decide.
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
