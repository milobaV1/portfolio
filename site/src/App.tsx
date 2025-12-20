import { ProjectCard } from "./components/project-card";
import { Sidebar } from "./components/sidebar";
import { ContactForm } from "./components/contact-form";
import uniwagenImg from "./assets/png/uniwagen.png";
import landRegistryImg from "./assets/png/land-registry.png";
import easyGreenImg from "./assets/jpeg/easy-green.jpeg";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Code2,
  Rocket,
  Server,
} from "lucide-react";

export default function App() {
  const projects = [
    {
      title: "Uniwagen",
      description: "Marketplace PWA for students in Pan-Atlantic University",
      imageUrl: uniwagenImg,
      tags: ["React", "TypeScript", "NestJS", "PostgreSQL"],
      githubUrl: "https://github.com/milobaV1/Uniwagen",
    },
    {
      title: "Land Registry",
      description: "Full-stack blockchain land registration system for Nigeria",
      imageUrl: landRegistryImg,
      tags: [
        "React",
        "Typescript",
        "Solidity",
        "NestJS",
        "Ethereum",
        "PostgreSQL",
      ],
      githubUrl: "https://github.com/milobaV1/land-registry-dApp",
    },
    {
      title: "Easy Green",
      description: "Loan and amortization application system (Backend Role)",
      imageUrl: easyGreenImg,
      tags: ["NestJS", "TypeScript", "MySQL"],
      githubUrl:
        "https://github.com/SoftwareENG-Group1/easy-green/tree/main/easy-green-backend",
    },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="w-full lg:ml-[20%] lg:w-[80%] pt-16 lg:pt-0">
        <section
          id="home"
          className="min-h-screen flex items-center px-6 md:px-12 lg:px-16 py-20 relative overflow-hidden"
        >
          {/* Background Decoration */}
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>

          <div className="max-w-5xl relative z-10">
            <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
              Hi, I'm <span className="text-primary">Michael Iloba</span>
            </h1>

            <h2 className="text-4xl text-muted-foreground mb-8">
              Backend & Smart Contract Developer
            </h2>

            <div className="flex gap-4 mb-16">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Let's Work Together
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-foreground text-foreground rounded-lg hover:bg-foreground hover:text-background transition-all duration-200"
              >
                View My Work
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/milobaV1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:border-primary hover:text-primary transition-all duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/michael-iloba-992830296/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-lg hover:border-secondary hover:text-secondary transition-all duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="min-h-screen flex items-center px-6 md:px-12 lg:px-16 py-20 bg-muted/30"
        >
          <div className="max-w-5xl w-full">
            <div className="mb-12">
              <span className="text-secondary text-sm uppercase tracking-widest mb-4 block">
                About Me
              </span>
              <h2 className="text-5xl mb-6 tracking-tight">
                Building Digital Solutions to Real World Problems
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  I'm a software developer focused on building secure, scalable
                  systems that power modern applications and solve real
                  problems.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My expertise spans across backend architectures, blockchain
                  development, and API design. I specialize in NestJS,
                  TypeScript, Solidity, PostgreSQL and MySQL.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Code2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Scalable Architecture</h4>
                    <p className="text-sm text-muted-foreground">
                      Designing backend systems that handle growth and
                      complexity
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <Rocket className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="mb-2">Smart Contracts</h4>
                    <p className="text-sm text-muted-foreground">
                      Building secure, efficient blockchain solutions with
                      Solidity
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Server className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2">API Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Creating robust REST APIs with proper authentication and
                      documentation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="min-h-screen px-6 md:px-12 lg:px-16  py-20"
        >
          <div className="max-w-6xl w-full">
            <div className="mb-12">
              <span className="text-secondary text-sm uppercase tracking-widest mb-4 block">
                Portfolio
              </span>
              <h2 className="text-5xl mb-6 tracking-tight">
                Featured Projects
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Here are some of my projects that showcase my skills (Click to
                view on Github).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>

            {/* <div className="mt-16 text-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-foreground text-foreground rounded-lg hover:bg-foreground hover:text-background transition-all duration-200"
              >
                View All Projects on GitHub
                <ArrowRight className="w-5 h-5" />
              </a>
            </div> */}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-screen flex items-center px-6 md:px-12 lg:px-16 py-20 bg-muted/30"
        >
          <div className="max-w-5xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left Column - Info */}
              <div>
                <span className="text-secondary text-sm uppercase tracking-widest mb-4 block">
                  Get In Touch
                </span>
                <h2 className="text-5xl mb-6 tracking-tight">
                  Let's Build Something Amazing Together
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your vision. Drop me a message and
                  let's start the conversation.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a
                        href="mailto:hello@alexmorgan.dev"
                        className="hover:text-primary transition-colors"
                      >
                        michaeliloba.2709@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-lg">
                      <Linkedin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">LinkedIn</p>
                      <a
                        href="https://www.linkedin.com/in/michael-iloba-992830296/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-secondary transition-colors"
                      >
                        linkedin.com/in/michaeliloba
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Github className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">GitHub</p>
                      <a
                        href="https://github.com/milobaV1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                      >
                        github.com/milobaV1
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className="bg-card p-8 rounded-xl border border-border shadow-lg">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
