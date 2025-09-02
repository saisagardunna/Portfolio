import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';

async function seedProjects() {
  await dbConnect();

  const projects = [
    {
      title: 'Sample Project 1',
      description: 'A sample project description.',
      imageUrl: '/placeholder.svg?height=200&width=400',
      githubUrl: 'https://github.com/sample/project1',
      liveUrl: 'https://project1.demo',
    },
    {
      title: 'Sample Project 2',
      description: 'Another sample project.',
      imageUrl: '/placeholder.svg?height=200&width=400',
      githubUrl: 'https://github.com/sample/project2',
      liveUrl: 'https://project2.demo',
    },
  ];

  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log('Projects seeded successfully!');
  process.exit(0);
}

seedProjects().catch((error) => {
  console.error('Error seeding projects:', error);
  process.exit(1);
});