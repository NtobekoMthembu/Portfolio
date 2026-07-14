import { ArrowBigDown } from "lucide-react";


export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4"
    >
      <div className="container max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

          {/* Left Side - Text */}
          <div className="text-center lg:text-left space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              <span className="opacity-0 animate-fade-in">
                Hi, I'm{" "}
              </span>

              <span className="text-primary opacity-0 animate-fade-in-delay-1">
                Ntobeko
              </span>

              <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
                Mthembu
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 opacity-0 animate-fade-in-delay-3">
              I am an aspiring software developer with an Bachelor of Information and Communication Technology Honours.
              I'm passionate about building
              impactful digital solutions and have a growing interest in Data
              Analysis and Cloud Computing. I'm eager to join a
              forward-thinking team where I can contribute, learn, and grow.
              I thrive in environments that value creativity, collaboration,
              and continuous improvement. With a strong drive to explore
              emerging technologies, I'm ready to bring my energy, curiosity,
              and commitment to a company that believes in developing talent
              from the ground up.
            </p>

            <div className="pt-4 opacity-0 animate-fade-in-delay-4">
              <a href="#projects" className="cosmic-button">
                See My Work
              </a>
            </div>
          </div>

          {/* Right Side - Avatar */}
          <div className="flex justify-center lg:justify-end">
            <div className="flex justify-center lg:justify-end">
                <div className="floating-avatar relative">
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl animate-pulse"></div>

                    <img
                    src="/avatar.jpeg"
                    alt="Ntobeko Mthembu"
                    className="rotating-avatar relative w-70 h-70 md:w-72 md:h-72 lg:w-90 lg:h-90 rounded-full object-cover border-4 border-primary shadow-2xl"
                    />
                </div>
                </div>
           
          </div>

        </div>
      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">
          Scroll Down
        </span>

        <ArrowBigDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};