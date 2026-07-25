import { IsNotEmpty, IsString, Min } from "class-validator";
import { CreateProjectDto } from "./create-project.dto";
import { PartialType } from '@nestjs/swagger';

export class UpdateProjectDto extends PartialType(CreateProjectDto) {

}