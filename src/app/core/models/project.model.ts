import { ActivityResponse, EvmIndicators } from './activity.model';

export interface ProjectSummary {
  id: string;
  name: string;
  description: string | null;
  cutoffDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectDetail {
  id: string;
  name: string;
  description: string | null;
  cutoffDate: string;
  createdAt: string;
  updatedAt: string;
  activities: ActivityResponse[];
  consolidatedIndicators: EvmIndicators | null;
}

export interface CreateProjectRequest {
  name: string;
  description: string | null;
  cutoffDate: string;
}

export type UpdateProjectRequest = CreateProjectRequest;
