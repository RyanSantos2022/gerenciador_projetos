import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateProjectDto } from './dto/updateProject.dto';
import { CreateProjectDto } from './dto/create-project.dto';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '../../generated/prisma/internal/prismaNamespace';

type Project = {
    id: string;
    title: string;
    description: string;
};

@Injectable()
export class ProjectsService {

    constructor(private readonly prismaService: PrismaService) { }

    private projects: Project[] = [
        {
            id: crypto.randomUUID(),
            title: 'Projeto test',
            description: 'Description Test'
        }

    ];

    async findAll() {
        const projects = await this.prismaService.project.findMany();

        console.log(projects);

        return projects;
    }

    async findOne(id: string): Promise<Project> {
        const project = await this.prismaService.project.findUnique({
            where: {
                id: id
            }
        });

        if (!project) throw new NotFoundException('Projeto não encontrado');

        return project;
    }

    async addProject(project: CreateProjectDto): Promise<Project> {
        const user = await this.prismaService.user.findUnique({
            where: {
                id: project.userId
            }
        });

        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }
        
        const projectCreated = await this.prismaService.project.create({
            data: {
                title: project.title,
                description: project.description,
                user: {
                    connect: {
                        id: project.userId
                    }
                }
            }
        });

        return projectCreated;
    }

    async updateProject(id: string, updatedProject: UpdateProjectDto): Promise<Project | undefined> {
        try {

            const projectUpdated = await this.prismaService.project.update({
                data: updatedProject,
                where: {
                    id: id
                }
            });
            return projectUpdated;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {

                    throw new NotFoundException('Projeto não encontrado');
                }
            }
            throw error;
        }
    }

    async deleteProject(id: string) {
        try {
            return await this.prismaService.project.delete({
                where: {
                    id: id
                }
            });
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                console.log('aqui');
                if (error.code === 'P2025') {
                    console.log('aqui2');
                    throw new NotFoundException('Projeto não encontrado');
                }
            }

            throw error;
        }



    }


}
