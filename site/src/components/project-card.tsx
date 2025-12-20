import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  githubUrl: string;
}

export function ProjectCard({
  title,
  description,
  imageUrl,
  tags,
  githubUrl,
}: ProjectCardProps) {
  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block" // ADD THIS WRAPPER
    >
      <div className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 right-4">
              <div className="bg-white rounded-full p-2">
                <ExternalLink className="w-4 h-4 text-foreground" />
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <h3 className="group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-muted text-foreground rounded-md text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
