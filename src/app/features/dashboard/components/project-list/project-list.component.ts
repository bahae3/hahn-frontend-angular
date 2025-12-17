import { Component, OnInit } from '@angular/core';
import { ProjectService } from 'src/app/core/services/project.service';
import { Project } from 'src/app/core/models/project.model';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  newProject: Partial<Project> = { title: '', description: '' };
  showCreateForm = false;

  constructor(private projectService: ProjectService) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.projectService.getProjects().subscribe({
      next: (data) => this.projects = data,
      error: (err) => console.error(err)
    });
  }

  createProject() {
    if (!this.newProject.title) return;
    this.projectService.createProject(this.newProject).subscribe({
      next: (project) => {
        this.projects.push(project);
        this.newProject = { title: '', description: '' };
        this.showCreateForm = false;
      },
      error: (err) => console.error(err)
    });
  }

  deleteProject(event: Event, id?: number) {
    event.stopPropagation();
    if (!id) return;
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p.id !== id);
        },
        error: (err) => console.error(err)
      });
    }
  }
}
