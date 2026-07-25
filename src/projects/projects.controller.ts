import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/updateProject.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    @ApiOperation({ summary: "Lista os Projetos" })
    @Get()
    getProjects() {
        return this.projectsService.findAll();
    }

    @ApiOperation({ summary: "Lista um projeto por ID" })
    @Get(':id')
    getProject(@Param('id') id: string) {
        return this.projectsService.findOne(id);
    }

    @ApiOperation({ summary: "Adiciona um Projeto" })
    @Post()
    addProject(@Body() createProjectDto: CreateProjectDto) {
        return this.projectsService.addProject(createProjectDto);
    }

    @ApiOperation({ summary: "Atualiza um projeto" })
    @Patch(':id')
    updateProject(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto) {

        return this.projectsService.updateProject(id, updateProjectDto);


    }

    @ApiOperation({ summary: "Deleta um Projeto" })
    @Delete(':id')
    deleteProject(@Param('id') id: string) {

        return this.projectsService.deleteProject(id);

    }
}
