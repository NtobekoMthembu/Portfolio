// import { Briefcase, Code, User } from "lucide-react";

// export const AboutSection = () => {
//     return (
//         <section id="about" className="py-24 px-4 relative">
//             <div className="container mx-auto max-w-5xl">
//                 <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
//                     About <span className="text-primary">Me</span>
//                 </h2>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gab-12 items-center">
//                     <div className="space-y-6">
//                         <h3 className="text-2xl font-semibold">
//                             Passionate Web Developer & Tech Innovator
//                         </h3>

//                         <p className="text-muted-foreground">
//                             With 1 year of experience as full stack developer, I specialize
//                             in creating responsive, accessible, and performant Web
//                             application using morden technologies
//                         </p>
//                         <p className="text-muted-foreground">
//                             I'm passionate about creating elagent solutions to complex problems,
//                             and I'm constantly learning new technologies and techniques to stay at the
//                             ever evolving web landscape.
//                         </p>

//                         <div className="flex flex-col sm:flex-row gab-4 pt-4 justify-center">
//                             <a href="#contact" className="cosmic-button">
//                                 Hit Me Up
//                             </a>

//                             <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
//                                 Download CV
//                             </a>

//                         </div>
//                     </div>

//                     <div className="grid grid-cols-1 gap-6">
//                         <div className="gradient-border p-6 card-hover">
//                             <div className="flex items-start gab-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
//                                     <Code />
                                    
//                                 </div>
//                                 <div className="text-left">
//                                     <h4 className="font-semibold text-lg">Web Development </h4>
//                                     <p className="text-muted-foreground">
//                                         creating a responsive web applications and websites using mordern frameworks. 
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="gradient-border p-6 card-hover">
//                             <div className="flex items-start gab-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
//                                     <User />
//                                 </div>
//                                 <div className="text-left">
//                                     <h4 className="font-semibold text-lg">UX/UI Design </h4>
//                                     <p className="text-muted-foreground">
//                                         Designing intutive user interfaces and seamless user experience. 
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="gradient-border p-6 card-hover">
//                             <div className="flex items-start gab-4">
//                                 <div className="p-3 rounded-full bg-primary/10">
                                    
//                                     <Briefcase />
//                                 </div>
//                                 <div className="text-left">
//                                     <h4 className="font-semibold text-lg">Project Management </h4>
//                                     <p className="text-muted-foreground">
//                                         Participating in projects from conception to competion with agile methodologies.  
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
                        
//                     </div>

//                 </div>
//             </div>

//         </section>
//     );
// };

import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                            Passionate Web Developer & Tech Innovator
                        </h3>

                        <p className="text-muted-foreground">
                            With 1 year of experience as a full stack developer, I specialize
                            in creating responsive, accessible, and performant web
                            applications using modern technologies.
                        </p>
                        <p className="text-muted-foreground">
                            I'm passionate about creating elegant solutions to complex problems,
                            and I'm constantly learning new technologies and techniques to stay at the
                            forefront of the ever-evolving web landscape.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="#contact" className="cosmic-button">
                                Hit Me Up
                            </a>

                            <a href="" download className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Web Development</h4>
                                    <p className="text-muted-foreground">
                                        Creating responsive web applications and websites using modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">UX/UI Design</h4>
                                    <p className="text-muted-foreground">
                                        Designing intuitive user interfaces and seamless user experiences.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Project Management</h4>
                                    <p className="text-muted-foreground">
                                        Participating in projects from conception to completion with agile methodologies.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};