import { CTASection } from "../components/home/CTASection";
import { motion } from "motion/react";

export function Testimonials() {
  const transformations = [
    {
      name: "James W.",
      story: "I was 40 lbs overweight and had zero energy. The coaches at Cross Fit didn't judge me; they met me where I was. 8 months later, I'm in the best shape of my life and have energy to play with my kids.",
      before: "https://picsum.photos/seed/before1/400/400",
      after: "https://picsum.photos/seed/after1/400/400",
      achievement: "Lost 40 lbs, gained confidence"
    },
    {
      name: "Maria L.",
      story: "I've never been athletic. I was terrified of lifting weights. The beginner program changed everything. I learned proper form, and now I feel strong and empowered every time I walk into the gym.",
      before: "https://picsum.photos/seed/before2/400/400",
      after: "https://picsum.photos/seed/after2/400/400",
      achievement: "First pull-up, consistent routine"
    }
  ];

  const quotes = [
    {
      text: "The community here is unmatched. You're never working out alone.",
      author: "Tom H."
    },
    {
      text: "I finally found a workout routine I actually look forward to.",
      author: "Jessica M."
    },
    {
      text: "The coaches actually care about your progress and safety.",
      author: "Robert K."
    },
    {
      text: "Best hour of my day, hands down.",
      author: "Amanda S."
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
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Real <span className="text-primary">Transformations</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              See what happens when you commit to yourself and trust the process.
            </p>
          </motion.div>

          <div className="space-y-20 max-w-5xl mx-auto">
            {transformations.map((t, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-dark rounded-2xl p-8 border border-white/10"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                  <div className="w-full md:w-1/2 flex gap-4">
                    <div className="relative w-1/2">
                      <span className="absolute top-2 left-2 bg-darker/80 text-white px-2 py-1 text-xs font-bold uppercase rounded">Before</span>
                      <img src={t.before} alt={`${t.name} Before`} className="w-full aspect-square object-cover rounded-lg grayscale" referrerPolicy="no-referrer" />
                    </div>
                    <div className="relative w-1/2">
                      <span className="absolute top-2 left-2 bg-primary text-white px-2 py-1 text-xs font-bold uppercase rounded">After</span>
                      <img src={t.after} alt={`${t.name} After`} className="w-full aspect-square object-cover rounded-lg" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <h3 className="text-2xl font-bold mb-2">{t.name}</h3>
                    <p className="text-primary font-medium mb-4">{t.achievement}</p>
                    <p className="text-gray-300 italic text-lg leading-relaxed">"{t.story}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-dark overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quotes.map((quote, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-darker p-6 rounded-xl border border-white/5"
              >
                <p className="text-gray-300 mb-4 italic">"{quote.text}"</p>
                <p className="text-white font-bold">- {quote.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
