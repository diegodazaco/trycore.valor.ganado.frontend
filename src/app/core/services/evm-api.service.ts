import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ProjectSummary,
  ProjectDetail,
  CreateProjectRequest,
  UpdateProjectRequest,
} from '../models/project.model';
import {
  ActivityResponse,
  CreateActivityRequest,
  UpdateActivityRequest,
} from '../models/activity.model';

@Injectable({ providedIn: 'root' })
export class EvmApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  // ── Proyectos ──────────────────────────────────────────────────────────────

  getProjects(): Observable<ProjectSummary[]> {
    return this.http.get<ProjectSummary[]>(`${this.base}/projects`);
  }

  getProject(id: string): Observable<ProjectDetail> {
    return this.http.get<ProjectDetail>(`${this.base}/projects/${id}`);
  }

  createProject(req: CreateProjectRequest): Observable<ProjectSummary> {
    return this.http.post<ProjectSummary>(`${this.base}/projects`, req);
  }

  updateProject(id: string, req: UpdateProjectRequest): Observable<ProjectSummary> {
    return this.http.put<ProjectSummary>(`${this.base}/projects/${id}`, req);
  }

  deleteProject(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/projects/${id}`);
  }

  // ── Actividades ────────────────────────────────────────────────────────────

  createActivity(projectId: string, req: CreateActivityRequest): Observable<ActivityResponse> {
    return this.http.post<ActivityResponse>(`${this.base}/projects/${projectId}/activities`, req);
  }

  updateActivity(id: string, req: UpdateActivityRequest): Observable<ActivityResponse> {
    return this.http.put<ActivityResponse>(`${this.base}/activities/${id}`, req);
  }

  deleteActivity(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/activities/${id}`);
  }
}
