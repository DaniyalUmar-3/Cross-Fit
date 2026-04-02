import { useState, type FormEvent } from "react";
import { Button } from "../components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function FreeTrial() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, send data to backend/CRM
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen pt-24 pb-12 flex items-center bg-darker overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto bg-dark rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          
          {/* Left Side - Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 p-8 md:p-12 bg-gradient-to-br from-dark to-darker relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Claim Your <span className="text-primary">Free Trial</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Take the first step towards a stronger, healthier you. No pressure, no commitment.
              </p>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-full mt-1">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Meet a Coach</h3>
                    <p className="text-gray-400">Discuss your goals and see if we're a good fit.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-full mt-1">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Tour the Facility</h3>
                    <p className="text-gray-400">Check out our equipment and clean space.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-full mt-1">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Try a Class</h3>
                    <p className="text-gray-400">Experience our supportive community firsthand.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <p className="text-sm text-gray-300 italic">
                  "I was so nervous to fill out this form, but it was the best decision I ever made. The coaches made me feel right at home."
                </p>
                <p className="text-white font-bold mt-2 text-sm">- Sarah M.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2 p-8 md:p-12 flex items-center justify-center"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-3xl font-heading font-bold mb-4">You're All Set!</h2>
                <p className="text-gray-400 mb-8">
                  We've received your request. One of our coaches will call you within 24 hours to schedule your free trial.
                </p>
                <Button href="/" variant="outline">Return Home</Button>
              </motion.div>
            ) : (
              <div className="w-full max-w-md">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-2">Reserve Your Spot</h2>
                  <p className="text-primary font-medium text-sm">* Only 5 spots left for new members this week</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full mt-4">
                    Book My Free Trial
                  </Button>
                  
                  <p className="text-xs text-gray-500 text-center mt-4">
                    By submitting this form, you agree to be contacted by Cross Fit regarding your inquiry.
                  </p>
                </form>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </main>
  );
}
