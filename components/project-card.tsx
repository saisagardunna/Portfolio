
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { IProject } from '@/models/Project';

export function ProjectCard({ title, description, imageUrl = '/placeholder.svg', link }: IProject) {
  const cardContent = (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">{title}</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="relative w-full h-48">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover rounded-md"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardContent>
    </motion.div>
  );

  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-gray-700">
      {link ? (
        <Link href={link} target="_blank" rel="noopener noreferrer" className="block">
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </Card>
  );
}