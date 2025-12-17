import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from 'src/app/core/services/project.service';
import { TaskService } from 'src/app/core/services/task.service';
import { Project } from 'src/app/core/models/project.model';
import { Task } from 'src/app/core/models/task.model';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit {
  project: Project | null = null;
  tasks: Task[] = [];
  newTask: { title: string; description: string; dueDate: string } = {
    title: '',
    description: '',
    dueDate: ''
  };
  isEditing = false;
  editedProject: Partial<Project> = {};

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService,
    private taskService: TaskService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProject(Number(id));
      this.loadTasks(Number(id));
    }
  }

  loadProject(id: number) {
    this.projectService.getProject(id).subscribe({
      next: (data) => {
        this.project = data;
        this.editedProject = { ...data };
      },
      error: (err) => console.error(err)
    });
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (this.isEditing && this.project) {
      this.editedProject = { ...this.project };
    }
  }

  saveProject() {
    if (!this.project?.id || !this.editedProject.title) return;
    this.projectService.updateProject(this.project.id, this.editedProject).subscribe({
      next: (updated) => {
        this.project = updated;
        this.isEditing = false;
      },
      error: (err) => console.error(err)
    });
  }

  deleteProject() {
    if (!this.project?.id) return;
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(this.project.id).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: (err) => console.error(err)
      });
    }
  }

  loadTasks(projectId: number) {
    this.taskService.getTasksByProject(projectId).subscribe({
      next: (data) => this.tasks = data,
      error: (err) => console.error(err)
    });
  }

  addTask() {
    if (!this.project?.id || !this.newTask.title || !this.newTask.dueDate) return;

    const taskPayload: Task = {
      title: this.newTask.title,
      description: this.newTask.description,
      dueDate: this.newTask.dueDate,
      isCompleted: false,
      projectId: this.project.id
    };

    this.taskService.addTask(taskPayload).subscribe({
      next: (task) => {
        this.tasks.push(task);
        this.newTask = { title: '', description: '', dueDate: '' };
      },
      error: (err) => console.error(err)
    });
  }

  toggleComplete(task: Task) {
    if (!task.id) return;

    // Toggle status locally first or strictly wait for API
    const previousStatus = task.isCompleted;
    task.isCompleted = !previousStatus;

    this.taskService.updateTask(task).subscribe({
      next: (updatedTask) => {
        // Task updated successfully
      },
      error: (err) => {
        console.error(err);
        task.isCompleted = previousStatus; // Revert on error
      }
    });
  }

  deleteTask(task: Task) {
    if (!task.id) return;
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(task.id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== task.id);
        },
        error: (err) => console.error(err)
      })
    }
  }
}

