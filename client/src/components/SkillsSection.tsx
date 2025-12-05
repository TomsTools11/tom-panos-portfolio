import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SkillCard, FeatureCard } from "./ui/brutalist-card";

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState("ai");

  const tabs = [
    { id: "ai", label: "🤖 AI & ML", emoji: "🤖" },
    { id: "technical", label: "⚡ Technical", emoji: "⚡" },
    { id: "business", label: "💼 Business", emoji: "💼" },
  ];

  const goToPreviousTab = () => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    const previousIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
    setActiveTab(tabs[previousIndex].id);
  };

  const goToNextTab = () => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    const nextIndex = currentIndex === tabs.length - 1 ? 0 : currentIndex + 1;
    setActiveTab(tabs[nextIndex].id);
  };

  const skills: Record<
    string,
    Array<{
      icon: string;
      name: string;
      level: string;
      levelColor: string;
      description: string;
      stars: number;
    }>
  > = {
    ai: [
      {
        icon: "🤖",
        name: "Generative AI",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "GPT-4, Claude, and LLM implementation",
        stars: 5,
      },
      {
        icon: "✍️",
        name: "Prompt Engineering",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "System prompts & advanced techniques",
        stars: 5,
      },
      {
        icon: "📚",
        name: "RAG",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Retrieval-augmented generation systems",
        stars: 4,
      },
      {
        icon: "🔧",
        name: "MLOps",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "ML operations & deployment",
        stars: 4,
      },
      {
        icon: "💬",
        name: "NLP",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Natural language processing",
        stars: 4,
      },
      {
        icon: "🔗",
        name: "Software Integration",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "AI chatbots & automation systems",
        stars: 5,
      },
    ],
    technical: [
      {
        icon: "🔌",
        name: "Model Context Protocol",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "MCP implementation & integration",
        stars: 4,
      },
      {
        icon: "🌐",
        name: "API Integration",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "RESTful & GraphQL APIs",
        stars: 5,
      },
      {
        icon: "🎨",
        name: "Web Design",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Modern, responsive interfaces",
        stars: 4,
      },
      {
        icon: "📊",
        name: "Data Analysis",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Insights & reporting",
        stars: 4,
      },
      {
        icon: "⚙️",
        name: "No-Code Platforms",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "Zapier, Make, and automation tools",
        stars: 5,
      },
      {
        icon: "🔄",
        name: "Agile/Waterfall",
        level: "Proficient",
        levelColor: "bg-[#0d91fd]",
        description: "Project management methodologies",
        stars: 3,
      },
    ],
    business: [
      {
        icon: "🔍",
        name: "Market Research",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "Deep analysis & insights",
        stars: 5,
      },
      {
        icon: "💼",
        name: "B2B Sales & Marketing",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "15+ years of experience",
        stars: 5,
      },
      {
        icon: "📈",
        name: "Growth Strategy",
        level: "Expert",
        levelColor: "bg-[#c2e3fe]",
        description: "Scaling & optimization",
        stars: 5,
      },
      {
        icon: "🤝",
        name: "Management Consulting",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Strategic advisory & implementation",
        stars: 4,
      },
      {
        icon: "✨",
        name: "Professional Writing",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Technical & business content",
        stars: 4,
      },
      {
        icon: "🚀",
        name: "Startup Fundraising",
        level: "Advanced",
        levelColor: "bg-[#0d91fd]",
        description: "Pitch development & VC relations",
        stars: 4,
      },
    ],
  };

  const features = [
    {
      icon: "🚀",
      title: "Growth Strategy",
      description: "Scaling businesses through strategic AI implementation",
    },
    {
      icon: "⏰",
      title: "14+ Years Experience",
      description: "Business development, marketing, and strategy",
    },
    {
      icon: "💡",
      title: "Proven Results",
      description: "12,000% ROI and 4.3X industry average conversions",
    },
    {
      icon: "🎯",
      title: "Human-Centered AI",
      description: "Combining psychology, behavior, and technology",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-20 h-20 bg-[#0d91fd] rounded-full border-4 border-border top-10 left-20 lg:z-auto -z-10 opacity-60"></div>
      <div className="absolute w-16 h-16 bg-[#9c27b0] rounded-full border-4 border-border bottom-10 right-10 lg:z-auto -z-10 opacity-60"></div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 px-2 py-2">
          <div className="inline-flex items-center gap-2 bg-card border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] mb-8">
            <span className="text-2xl">💪</span>
            <span className="text-foreground">EXPERTISE</span>
          </div>

          <h2 className="text-5xl lg:text-7xl font-black mb-6">
            <span className="gradient-text">Areas of Expertise</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            14+ years of business development, sales, and marketing experience combined with 3 years of AI specialization—helping companies leverage technology to accelerate growth and drive measurable results.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-16 px-6 py-4">
          <div className="flex gap-1 sm:gap-2 bg-card border-4 border-border rounded-2xl p-1 sm:p-2 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] max-w-full overflow-visible">
            <button
              onClick={goToPreviousTab}
              className="border-4 border-border rounded-2xl font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] p-2 sm:p-3 bg-card hover:bg-muted flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous tab"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="flex gap-1 sm:gap-2 overflow-x-auto scrollbar-hide flex-1 min-w-0 px-2 py-2 -mx-2 -my-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold transition-all duration-200 flex-shrink-0 min-w-[80px] sm:min-w-auto text-sm sm:text-base min-h-[44px] flex items-center justify-center ${
                    activeTab === tab.id
                      ? "bg-[#0d91fd] text-white border-4 border-border shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]"
                      : "bg-card text-muted-foreground border-4 border-transparent hover:border-muted"
                  }`}
                >
                  <span className="sm:hidden text-lg">{tab.emoji}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
            <button
              onClick={goToNextTab}
              className="border-4 border-border rounded-2xl font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] p-2 sm:p-3 bg-card hover:bg-muted flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next tab"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 px-2 py-2">
          {skills[activeTab]?.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              name={skill.name}
              level={skill.level}
              levelColor={skill.levelColor}
              description={skill.description}
              stars={skill.stars}
            />
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-2 py-2">
          {features.map((feature, index) => (
            <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
