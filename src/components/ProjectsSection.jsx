import { ArrowBigRight, ExternalLink, Github } from "lucide-react";


const projects = [
    {
        id: 1,
        tittle: "NTK MarketPlace",
        description: "CRM for local automotive sales inspired by Ntokozo cars",
        image: "/projects/ntk.png",
        tags: ["Firebase","React","NestJS"],
        demoUrl: "https://ntk-frontend.vercel.app",
        githubUrl: "https://github.com/NtobekoMthembu/Ntk_frontend",
    },
    {
        id: 2,
        tittle: "VarsityGienie Club Hub",
        description: "Community of collaborations for graduate to gain experience and exposure real world projects",
        image: "/projects/V.png",
        tags: ["NestJS","React","Firebase"],
        demoUrl: "#",
        githubUrl: "https://github.com/NtobekoMthembu/Varsity-Genie-Club-Frontend",
    },
    {
        id: 3,
        tittle: "Nova Nest: Session Tracker",
        description: " A real-time web application to monitor user login activity, logout events, and session history, integrating frontend and backend services",
        image: "/projects/nn.png",
        tags: ["NestJS","React","Firebase"],
        demoUrl: "#",
        githubUrl: "https://github.com/NtobekoMthembu/API_Test_Nest.js",
    },
    {
        id: 4,
        tittle: "School Management",
        description: "Assist with managing school admision for new students and track progress",
        image: "/projects/emb.png",
        tags: ["Python","Django","HTML/CSS"],
        demoUrl: "#",
        githubUrl: "https://github.com/NtobekoMthembu/Embizweni",
    },
    {
        id: 5,
        tittle: "Auto Repairs",
        description: "Allow clients to be able to book service slots without making a phone call ",
        image: "/projects/Auto.png",
        tags: ["Django","HTML/CSS", "Javascripts"],
        demoUrl: "#",
        githubUrl: "https://github.com/NtobekoMthembu/AutoRepair",
    },
    
];


export const ProjectSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-primary">Projects</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my recent projects. Each project is carefully crafted with attention to details, 
                    performance, and user experience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                            <div className="h-48  overflow-hidden">
                                <img src={project.image} alt={project.tittle} className="w-full h-full object-cover transtion-transform duration-500 group-hover:scale-110" />
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            
                                <h3 className="tex-xl font-semibold mb-2"> {project.tittle}</h3>
                                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        <a href={project.demoUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                            <ExternalLink size={20} />
                                        </a>
                                        <a href={project.githubUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a className="cosmic-button w-fit flex items-center mx-auto gap-2" target="_blank" href="https://github.com/NtobekoMthembu">
                        Check My Github <ArrowBigRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};