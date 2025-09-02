
'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/project-card';
import type { IProject } from '@/models/Project';

interface ProjectsClientProps {
  projects: IProject[];
}

export function ProjectsClient({ projects }: ProjectsClientProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10"
    >
      {projects.map((project) => (
        <motion.div
          key={project._id || project.title} // Fallback to title if _id is undefined
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <ProjectCard {...project} />
        </motion.div>
      ))}
    </motion.div>
  );
}
