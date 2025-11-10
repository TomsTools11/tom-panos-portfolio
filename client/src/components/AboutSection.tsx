import { Lightbulb, Target, Zap, Bot, TrendingUp, Brain } from "lucide-react";
import { StatCard, EmojiCard } from "./ui/brutalist-card";

const AboutSection = () => {
  const stats = [
    {
      icon: <Target className="w-8 h-8 text-[#00bcd4]" />,
      number: "15+",
      label: "Years Experience",
    },
    {
      icon: <Zap className="w-8 h-8 text-[#2196f3]" />,
      number: "4+",
      label: "Years in AI",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#4caf50]" />,
      number: "12,000%",
      label: "ROI Achieved",
    },
    {
      icon: <Bot className="w-8 h-8 text-[#9c27b0]" />,
      number: "28.6%",
      label: "Chatbot Conversion",
    },
  ];

  const highlights = [
    {
      icon: "🧠",
      text: "Specialized in AI research, prompt engineering, and generative AI implementation",
    },
    {
      icon: "⚡",
      text: "Expert in marketing automation, CRM systems, and AI-driven business solutions",
    },
    {
      icon: "🚀",
      text: "Built AI chatbots achieving 4.3X industry average conversion rates",
    },
    {
      icon: "🌟",
      text: "Studied AI research from experts like Nick Bostrom, Roman Yampolskiy, and Steven Pinker",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-24 h-24 bg-[#00bcd4] rounded-full border-4 border-border top-20 left-10 lg:z-auto -z-10 opacity-60"></div>
      <div className="absolute w-16 h-16 bg-[#ff9800] rounded-full border-4 border-border bottom-20 right-20 lg:z-auto -z-10 opacity-60"></div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - About content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-card border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]">
              <Lightbulb className="w-5 h-5 text-[#ff9800]" />
              <span className="text-foreground">About Me</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-black">
              <span className="gradient-text">My Journey</span>
            </h2>

            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I began my career 15+ years ago in boiler room sales, where I developed a fascination with human behavior and decision-making psychology. I founded a consulting firm helping founders and entrepreneurs raise funding through more authentic sales approaches.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Since GPT 3.5's release in November 2022, I've dedicated 3-4 years to AI work as a prompt engineer, writing system prompts for AI startups, implementing revenue-driving chatbots for ecommerce businesses, and studying AI research from leading experts.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm now pursuing a career in AI research and policy, where my combined expertise in human behavior, language, and technology positions me to contribute unique perspectives to the field.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-card border-4 border-border rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]">
              <div className="flex items-start gap-4">
                <Brain className="w-8 h-8 text-[#00bcd4] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">My Mission</h3>
                  <p className="text-muted-foreground">
                    To help companies learn how to leverage the power of AI as a tool that enables teams and employees to <span className="text-[#00bcd4] font-bold">learn faster</span>, <span className="text-[#2196f3] font-bold">work smarter</span>, and <span className="text-[#4caf50] font-bold">become irreplaceable</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#00bcd4] border-4 border-border rounded-full flex items-center justify-center text-xl">
                    {highlight.icon}
                  </div>
                  <p className="text-muted-foreground font-medium">{highlight.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Stats and emoji */}
          <div className="space-y-8">
            <div className="flex justify-center">
              <EmojiCard emoji="🤖" />
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-black mb-2 text-foreground">AI-Powered Results</h3>
              <div className="w-16 h-1 bg-[#00bcd4] mx-auto"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <StatCard key={index} icon={stat.icon} number={stat.number} label={stat.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
