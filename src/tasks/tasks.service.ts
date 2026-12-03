import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';

export interface TaskItem {
  id: number;
  title: string;
  description: string;
  ownerId: number;
  createdAt: Date;
}

@Injectable()
export class TasksService {
  private tasks: TaskItem[] = [];

  create(dto: CreateTaskDto, userId: number) {
    const task: TaskItem = {
      id: this.tasks.length + 1,
      title: dto.title,
      description: dto.description ?? '',
      ownerId: userId,
      createdAt: new Date(),
    };

    this.tasks.push(task);
    return task;
  }

  findForUser(userId: number) {
    return this.tasks.filter((task) => task.ownerId === userId);
  }

  findAll() {
    return this.tasks;
  }
}