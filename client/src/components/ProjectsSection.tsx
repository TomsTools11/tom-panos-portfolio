import { Star } from "lucide-react";
import { ProjectCard, SimpleProjectCard } from "./ui/brutalist-card";

const ProjectsSection = () => {
  const projects = [
    {
      id: "01",
      title: "Kind Oasis AI Chatbot",
      description:
        "Revolutionary AI chatbot for ecommerce wellness products achieving 28.6% add-to-cart rate (4.3X industry average) and 22% conversion rate (1.5X industry average). Delivered 10,078% ROI within 60 days and sustained 83% month-over-month sales growth, reaching 12,000% ROI at the 6-month mark.",
      technologies: ["Generative AI", "NLP", "E-commerce Integration", "Custom Prompts", "Analytics"],
      bgColor: "bg-gradient-to-br from-purple-600 to-blue-600",
      textColor: "text-white",
    },
    {
      id: "02",
      title: "Marketing Automation System",
      description:
        "Company-wide marketing requests tool that dramatically reduced timelines and eliminated miscommunication, streamlining operations for a growing wellness products company.",
      technologies: ["Workflow Automation", "CRM Integration", "No-Code Platforms", "Process Optimization"],
      bgColor: "bg-gradient-to-br from-cyan-500 to-blue-600",
      textColor: "text-white",
    },
  ];

  const additionalProjects = [
    {
      title: "SaaS Startup Fundraising",
      description:
        "Developed comprehensive VC pitch deck and fundraising strategy for pre-seed SaaS startup, resulting in successful $250K funding round within 90 days of engagement.",
      technologies: ["Pitch Development", "Business Strategy", "VC Relations", "Market Analysis"],
    },
    {
      title: "Boutique E-commerce Growth",
      description:
        "Implemented SEO-optimized website and digital marketing strategy for boutique sneaker shop, increasing traffic and online sales to enable opening of second physical location within 12 months.",
      technologies: ["SEO", "Web Design", "Digital Marketing", "E-commerce Strategy"],
    },
    {
      title: "Property Management AI Assistant",
      description:
        "Built custom AI solution that reduced property description writing time by 75% for large property management firm, dramatically improving team efficiency and output quality.",
      technologies: ["GPT-4", "Prompt Engineering", "API Integration", "Workflow Automation"],
    },
    {
      title: "Investment Firm Chatbot",
      description:
        "Created AI-powered chatbot that significantly improved customer service response times for investment firm, enhancing client satisfaction and operational efficiency.",
      technologies: ["Conversational AI", "Financial Services", "Customer Service", "Integration"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-32 h-32 bg-[#0d91fd] rounded-full border-4 border-border top-20 right-10 lg:z-auto -z-10 opacity-60"></div>
      <div className="absolute w-20 h-20 bg-[#0d91fd] rounded-full border-4 border-border bottom-20 left-10 lg:z-auto -z-10 opacity-60"></div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-card border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] mb-8">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="text-foreground">Featured Work</span>
            <span className="text-xl">⚡</span>
          </div>

          <h2 className="text-5xl lg:text-7xl font-black mb-6">
            <span className="gradient-text">Key Achievements</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AI-powered solutions delivering measurable business impact
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-12 mb-20">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              bgColor={project.bgColor}
              textColor={project.textColor}
              projectId={project.id}
              onExternalClick={() => window.open(
                project.id === "01" 
                  ? "https://ko-chatbot-casestudy.netlify.app/" 
                  : "https://tom-panos.com", 
                "_blank"
              )}
              onGithubClick={() => window.open("https://www.linkedin.com/in/tpanos/", "_blank")}
            />
          ))}
        </div>

        {/* Additional Projects */}
        <div>
          <h3 className="text-3xl font-black mb-8 text-center">
            <span className="gradient-text">More Success Stories</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {additionalProjects.map((project, index) => (
              <SimpleProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
