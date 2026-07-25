import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateProjectDto {
    @ApiProperty({
        description: 'Titulo do Projeto',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    title: string;

    @ApiProperty({
        description: 'Descrição do Projeto'
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    description: string;

    @ApiProperty({
        description: 'ID do usuário dono do projeto'
    })
    @IsString()
    @IsNotEmpty()
    userId: string;
}