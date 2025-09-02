
'use server';

import dbConnect from '@/lib/mongodb';
import Project, { IProject } from '@/models/Project';
import { revalidatePath } from 'next/cache';

export async function getProjects(): Promise<IProject[]> {
  try {
    await dbConnect();
    const projects = await Project.find({}).lean();
    return JSON.parse(JSON.stringify(projects)) as IProject[];
  } catch (error: any) {
    console.error('Error fetching projects:', error);
    throw new Error(`Failed to fetch projects: ${error.message || 'Server error'}`);
  }
}

export async function addProject(
  prevState: any,
  formData: FormData
): Promise<{ success: boolean; message: string; project?: IProject }> {
  try {
    await dbConnect();
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const imageUrl = (formData.get('imageUrl') as string) || '/placeholder.svg';
    const link = formData.get('link') as string;

    if (!title || !description) {
      return { success: false, message: 'Title and description are required.' };
    }

    const newProject = await Project.create({
      title,
      description,
      imageUrl,
      link,
    });

    revalidatePath('/projects');
    revalidatePath('/admin/projects/edit');

    return {
      success: true,
      message: 'Project added successfully!',
      project: JSON.parse(JSON.stringify(newProject)),
    };
  } catch (error: any) {
    console.error('Error adding project:', error);
    return { success: false, message: `Failed to add project: ${error.message || 'Server error'}` };
  }
}

export async function deleteProject(id: string): Promise<{ success: boolean; message: string }> {
  try {
    await dbConnect();
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      return { success: false, message: 'Project not found.' };
    }
    revalidatePath('/projects');
    revalidatePath('/admin/projects/edit');
    return { success: true, message: 'Project deleted successfully!' };
  } catch (error: any) {
    console.error('Error deleting project:', error);
    return { success: false, message: `Failed to delete project: ${error.message || 'Server error'}` };
  }
}
