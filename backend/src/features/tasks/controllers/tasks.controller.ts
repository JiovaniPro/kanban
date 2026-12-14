import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateTaskDto } from '../dto/create-task.dto';
import { FindTasksQueryDto } from '../dto/find-tasks-query.dto';
import { UpdateTaskStatusDto } from '../dto/update-task-status.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TasksService } from '../services/tasks.service';

// routes /tasks : liste, détail, création, modification, statut, suppression
@ApiTags('Tâches')
@ApiBadRequestResponse({ description: 'Entrée invalide' })
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  findAll(@Query() filters: FindTasksQueryDto) {
    return this.tasks.findAll(filters);
  }

  @Get(':id')
  @ApiNotFoundResponse({ description: 'Tâche introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tasks.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasks.create(dto);
  }

  @Patch(':id')
  @ApiNotFoundResponse({ description: 'Tâche introuvable' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto) {
    return this.tasks.update(id, dto);
  }

  @Patch(':id/status')
  @ApiNotFoundResponse({ description: 'Tâche introuvable' })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() { status }: UpdateTaskStatusDto,
  ) {
    return this.tasks.update(id, { status });
  }

  @Delete(':id')
  @ApiNotFoundResponse({ description: 'Tâche introuvable' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tasks.remove(id);
  }
}
