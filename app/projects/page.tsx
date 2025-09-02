'use client';

import { motion } from 'framer-motion';
import { ProjectsClient } from '@/components/projects-client';
import { getProjects } from '@/app/actions/projects';
import { useEffect, useState } from 'react';
import type { IProject } from '@/models/Project';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<IProject[]>([]);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      }
    }
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <section className="relative w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-gray-900 dark:text-white">
              My Projects
            </h1>
            <p className="mx-auto max-w-[700px] mt-4 text-gray-600 dark:text-gray-300 md:text-xl/relaxed">
              Explore my collection of projects showcasing web development and data analytics expertise.
            </p>
          </motion.div>
        </div>
      </section>
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <ProjectsClient projects={projects} />
        </div>
      </section>
    </div>
  );
}
