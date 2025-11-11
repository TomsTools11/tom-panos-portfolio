import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute w-32 h-32 bg-[#2196f3] rounded-full border-4 border-border top-10 right-10 lg:z-auto -z-10 opacity-80"></div>
      <div className="absolute w-20 h-20 bg-[#2196f3] rounded-full border-4 border-border top-32 right-32 lg:z-auto -z-10 opacity-80"></div>
      <div className="absolute w-16 h-16 bg-[#4caf50] rounded-full border-4 border-border top-20 right-52 lg:z-auto -z-10 opacity-80"></div>

      <div className="container mx-auto px-6 py-12 lg:pt-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left side - Content */}
          <div className="space-y-8">
            {/* Location badge */}
            <div className="inline-flex items-center gap-2 bg-[#2196f3] border-4 border-border rounded-full px-6 py-3 font-bold shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-background" />
              <span className="text-background">Milwaukee, WI</span>
            </div>

            {/* Main heading */}
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-black leading-tight">
                <span className="gradient-text">Tom</span>
                <br />
                <span className="gradient-text">Panos</span>
                <span className="text-foreground">|</span>
              </h1>

              <h2 className="text-2xl lg:text-3xl font-bold text-[#2196f3]">
                AI Researcher/Prompt Engineer
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Passionate AI consultant and researcher with 15+ years of experience in business development and 4 years dedicated to AI. I help companies leverage AI to learn faster, work smarter, and become irreplaceable through innovative solutions and strategic implementation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a
                href="mailto:tom@growthscience.ai"
                className="bg-[#2196f3] text-white border-4 border-border rounded-2xl font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] px-8 py-4 text-lg w-full sm:w-auto text-center"
              >
                Get In Touch
              </a>
              <button
                onClick={() => scrollToSection("experience")}
                className="bg-transparent text-[#2196f3] border-4 border-[#2196f3] rounded-2xl font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(33,150,243,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(33,150,243,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] px-8 py-4 text-lg w-full sm:w-auto"
              >
                My Experience
              </button>
              <a
                href="https://tom-panos.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#207dc8] text-white border-4 border-border rounded-2xl font-bold transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] px-8 py-4 text-lg w-full sm:w-auto text-center"
              >
                Main Website
              </a>
            </div>

            {/* Contact Links */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://www.linkedin.com/in/tpanos/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 border-4 border-border rounded-2xl flex items-center justify-center text-2xl transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] bg-[#0077b5]"
              >
                <FontAwesomeIcon icon={faLinkedin} className="w-8 h-8 text-white" />
              </a>
              <a
                href="mailto:tom@growthscience.ai"
                className="w-16 h-16 border-4 border-border rounded-2xl flex items-center justify-center text-2xl transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] bg-[#2196f3]"
              >
                <FontAwesomeIcon icon={faEnvelope} className="w-8 h-8 text-white" />
              </a>
              <a
                href="tel:+15153448277"
                className="w-16 h-16 border-4 border-border rounded-2xl flex items-center justify-center text-2xl transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-1px] hover:translate-y-[-1px] bg-[#4caf50]"
              >
                <FontAwesomeIcon icon={faPhone} className="w-8 h-8 text-white" />
              </a>
            </div>
          </div>

          {/* Right side - Initials Logo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative frame */}
              <div className="bg-card border-4 border-border rounded-2xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all duration-200 hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:translate-x-[-2px] hover:translate-y-[-2px] w-80 h-80 flex items-center justify-center overflow-hidden">
                <img src="/avatar.png" alt="Tom Panos Avatar" className="w-full h-full object-cover" />
              </div>

              {/* Decorative circles around the frame */}
              <div className="absolute w-12 h-12 bg-[#2196f3] rounded-full border-4 border-border -top-6 -left-6 lg:z-auto -z-10 opacity-80"></div>
              <div className="absolute w-8 h-8 bg-[#2196f3] rounded-full border-4 border-border -top-4 -right-4 lg:z-auto -z-10 opacity-80"></div>
              <div className="absolute w-10 h-10 bg-[#4caf50] rounded-full border-4 border-border -bottom-5 -left-5 lg:z-auto -z-10 opacity-80"></div>
              <div className="absolute w-6 h-6 bg-[#ff9800] rounded-full border-4 border-border -bottom-3 -right-3 lg:z-auto -z-10 opacity-80"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
