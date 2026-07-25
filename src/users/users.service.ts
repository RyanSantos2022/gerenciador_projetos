import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClient } from '../../generated/prisma/client';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaClientKnownRequestError } from '../../generated/prisma/internal/prismaNamespace';

@Injectable()
export class UsersService {
    constructor(private readonly prismaService: PrismaService) { }

    async createUser(payload: CreateUserDto) {

        try {
            return await this.prismaService.user.create({
                data: payload
            });
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException('E-mail já cadastrado');
                }

                throw error;

            }

            throw error;
        }
    }

    async getUsers() {
        return await this.prismaService.user.findMany();
    }

    async findOne(id: string) {
        const user = await this.prismaService.user.findUnique({
            where: {
                id
            },
            include: {
                projects: true
            }
        });

        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }

        return user;
    }

    async findProjectsByUser(userId: string, page: number, limit: number) {
        const user = await this.prismaService.user.findUnique({
            where: {
                id: userId
            }
        });

        if (!user) {
            throw new NotFoundException('Usuário não existe');
        }

        const projects = await this.prismaService.project.findMany({
            where: {
                userId
            },
            skip: (page - 1) * limit,
            take: limit
        });

        return projects;
    }


}
