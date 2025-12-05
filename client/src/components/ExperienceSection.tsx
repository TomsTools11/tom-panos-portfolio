import { Briefcase, GraduationCap } from "lucide-react";
import { ExperienceCard } from "./ui/brutalist-card";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Head of Software & AI",
      company: "Kind Oasis",
      period: "November 2024 - October 2025",
      location: "Milwaukee, WI",
      description:
        "Led all company efforts to drive operational efficiencies by leveraging custom software tools and generative artificial intelligence for a wellness products company.",
      achievements: [
        "Developed marketing requests tool reducing timelines",
        "Implemented AI chatbot: 28.6% add-to-cart (4.3X industry avg)",
        "Delivered 22% conversion rate (1.5X industry avg)",
        "Generated 12,000% ROI at 6 month point"
      ],
      color: "bg-[#0d91fd]",
    },
    {
      title: "Founder",
      company: "GrowthScience AI",
      period: "December 2022 - October 2025",
      location: "Chicago, IL / Milwaukee, WI",
      description:
        "Founded AI agency helping growth-focused companies scale rapidly, empowering teams to increase output with fewer resources through custom AI assistants and agents. Clients include BusinessGenie, BazataTech, and Skail AI.",
      achievements: [
        "Grew client base by 3x in first 6 months",
        "Ran firm profitably for 3 years",
        "Wrote AI system prompts for Skail AI SaaS platform",
        "Helped sneaker shop scale to 2nd location",
        "Secured $250K pre-seed funding for SaaS client"
      ],
      color: "bg-[#0d91fd]",
    },
    {
      title: "Founder",
      company: "Growth Language",
      period: "February 2020 - January 2023",
      location: "Chicago, IL",
      description:
        "Founded consultancy providing fractional growth strategy, sales, and marketing leadership to early-stage startups, helping founders scale their businesses through strategic advisory and hands-on implementation.",
      achievements: [
        "Served as Fractional Director for multiple clients including C3 Funds, Tomi.ai, Gluework, and Finopotamus",
        "Led digital growth and partnership development initiatives",
        "Implemented sales and marketing strategies for B2B SaaS companies",
        "Provided growth strategy advisory across diverse industries"
      ],
      color: "bg-[#0d91fd]",
    },
    {
      title: "Business Development Lead",
      company: "Alexander Group",
      period: "May 2018 - July 2019",
      location: "Chicago, IL",
      description:
        "Led manufacturing practice business development at leading sales consulting firm, implementing sales intelligence platforms and driving revenue growth.",
      achievements: [
        "Achieved 112% of quota in first fiscal year",
        "Contributed to 8% overall revenue growth",
        "Created Salesforce process that became firm standard",
        "Led manufacturing & distribution practice"
      ],
      color: "bg-[#0d91fd]",
    },
    {
      title: "Head of New Business",
      company: "Elevate Studios",
      period: "February 2017 - April 2018",
      location: "Chicago, IL",
      description:
        "Drove new business development for digital agency, implementing CRM systems and creating efficient proposal processes.",
      achievements: [
        "Closed $300K in new business in first quarter",
        "Secured 3 new clients via diversification strategy",
        "Implemented new CRM & marketing automation",
        "Increased team efficiency by 50% with new RFP process"
      ],
      color: "bg-[#0d91fd]",
    },
    {
      title: "Sales & Marketing Manager",
      company: "MarcusEvans Group",
      period: "October 2014 - April 2017",
      location: "Chicago, IL",
      description:
        "Led sales and marketing team for Higher Education CXO summit, consistently ranking as top revenue producer globally.",
      achievements: [
        "Led team to double summit revenue to $500,000",
        "Closed 18 of 22 companies with 90% renewal rate",
        "Ranked top 40 of 500+ revenue producers globally",
        "Maintained highest client retention at 90%"
      ],
      color: "bg-[#0d91fd]",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-24 h-24 bg-[#0d91fd] rounded-full border-4 border-border top-10 left-10 lg:z-auto -z-10 opacity-60"></div>
      <div className="absolute w-16 h-16 bg-[#0d91fd] rounded-full border-4 border-border bottom-10 right-20 lg:z-auto -z-10 opacity-60"></div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-card border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] mb-8">
            <Briefcase className="w-5 h-5 text-[#0d91fd]" />
            <span className="text-foreground">Professional Journey</span>
          </div>

          <h2 className="text-5xl lg:text-7xl font-black mb-6">
            <span className="gradient-text">Experience</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">14+ years of driving results through innovation and strategy</p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline line */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-8 top-20 w-1 h-32 bg-muted z-0"></div>
                )}

                <div className="flex gap-8 relative z-10">
                  {/* Timeline dot */}
                  <div
                    className={`w-16 h-16 ${exp.color} border-4 border-border rounded-full flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]`}
                  >
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>

                  {/* Experience card */}
                  <ExperienceCard
                    className="flex-1"
                    title={exp.title}
                    company={exp.company}
                    period={exp.period}
                    location={exp.location}
                    description={exp.description}
                    achievements={exp.achievements}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-card border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] mb-6">
              <GraduationCap className="w-5 h-5 text-[#0d91fd]" />
              <span className="text-foreground">Education</span>
            </div>
          </div>

          <div className="bg-card border-4 border-border rounded-2xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-[#0d91fd] border-4 border-border rounded-full flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black text-foreground mb-2">Drake University</h3>
                <p className="text-lg text-[#0d91fd] font-bold mb-2">BA in English | Minor in Philosophy & Film Studies</p>
                <p className="text-muted-foreground mb-4">2006 - 2010 | Des Moines, IA</p>
                <p className="text-muted-foreground leading-relaxed">
                  Academic focus on connections across different schools of philosophy and their representation in modern literary works. Senior thesis on the philosophy of Christianity, exploring how allegory and metaphor inform different understandings of text. Directed a short film as part of minor.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div id="contact" className="text-center mt-20">
          <div className="border-4 border-border rounded-2xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-2px] hover:translate-y-[-2px] max-w-2xl mx-auto p-8 bg-gradient-to-r from-[#0d91fd] to-[#0d91fd]">
            <h3 className="text-3xl font-black mb-4 text-white">Ready to Work Together?</h3>
            <p className="text-lg mb-6 text-white opacity-90">
              Let's leverage AI to help your team learn faster, work smarter, and become irreplaceable. I'm always excited to take on new challenges and build innovative solutions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:tom@tom-panos.com"
                className="bg-white text-[#0d91fd] px-8 py-4 rounded-2xl font-bold border-4 border-border shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
              >
                Get In Touch
              </a>
              <a
                href="https://www.linkedin.com/in/tpanos/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent border-4 border-white text-white px-8 py-4 rounded-2xl font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
              >
                View LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
