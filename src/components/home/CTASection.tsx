import { Button } from "../ui/Button";
import { motion } from "motion/react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/crossfit-cta/1920/1080" 
          alt="Gym Background" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-darker/90"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Ready To Change Your <span className="text-primary">Life?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Stop waiting for the "perfect time". Your fitness journey starts with a single step. Claim your free trial class today and see why our members love it here.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button href="/free-trial" size="xl" className="w-full sm:w-auto">
              Book Your Free Trial
            </Button>
          </div>
          
          <p className="mt-6 text-sm text-gray-400">
            *Limited spots available for new members this week.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
