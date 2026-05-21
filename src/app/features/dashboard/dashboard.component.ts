import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EvmApiService } from '../../core/services/evm-api.service';
import { ProjectSummary, ProjectDetail } from '../../core/models/project.model';
import { ActivityResponse } from '../../core/models/activity.model';

import { JsonSumPipe } from '../../shared/pipes/json-sum.pipe';
import { EvmChartComponent } from './components/evm-chart.component';
import { ActivitiesTableComponent } from './components/activities-table.component';
import { ActivityFormComponent } from './components/activity-form.component';
import { ProjectFormComponent } from './components/project-form.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CurrencyPipe, DecimalPipe, JsonSumPipe,
    EvmChartComponent, ActivitiesTableComponent,
    ActivityFormComponent, ProjectFormComponent,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(EvmApiService);

  // ── Estado ─────────────────────────────────────────────────────────────────
  projects     = signal<ProjectSummary[]>([]);
  project      = signal<ProjectDetail | null>(null);
  loading      = signal(false);
  loadingDetail= signal(false);

  showProjectForm  = signal(false);
  editingProject   = signal<ProjectSummary | null>(null);
  showActivityForm = signal(false);
  editingActivity  = signal<ActivityResponse | null>(null);

  // ── Computed ───────────────────────────────────────────────────────────────
  indicators = computed(() => this.project()?.consolidatedIndicators ?? null);

  overallStatus = computed(() => {
    const ind = this.indicators();
    if (!ind || ind.cpi == null || ind.spi == null) return 'neutral';
    const min = Math.min(ind.cpi, ind.spi);
    if (min >= 1) return 'good';
    if (min >= 0.8) return 'warning';
    return 'bad';
  });

  statusConfig = computed(() => {
    const map = {
      good:    { label: 'Proyecto en buen estado',  bg: 'bg-emerald-500/10 border-emerald-500/30', text: 'text-emerald-400', dot: 'bg-emerald-400' },
      warning: { label: 'Proyecto con riesgo',      bg: 'bg-amber-500/10 border-amber-500/30',    text: 'text-amber-400',   dot: 'bg-amber-400'   },
      bad:     { label: 'Proyecto en alerta crítica',bg: 'bg-rose-500/10 border-rose-500/30',      text: 'text-rose-400',    dot: 'bg-rose-400'    },
      neutral: { label: 'Sin datos suficientes',    bg: 'bg-slate-700/50 border-slate-600',        text: 'text-slate-400',   dot: 'bg-slate-400'   },
    };
    return map[this.overallStatus()];
  });

  // ── Lifecycle ──────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.loadProjects();
  }

  // ── Proyectos ──────────────────────────────────────────────────────────────
  loadProjects(): void {
    this.loading.set(true);
    this.api.getProjects().subscribe({
      next: (list) => {
        this.projects.set(list);
        this.loading.set(false);
        if (list.length > 0) this.selectProject(list[0].id);
      },
      error: () => this.loading.set(false),
    });
  }

  selectProject(id: string): void {
    this.loadingDetail.set(true);
    this.api.getProject(id).subscribe({
      next: (p) => { this.project.set(p); this.loadingDetail.set(false); },
      error: () => this.loadingDetail.set(false),
    });
  }

  onProjectChange(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    if (id) this.selectProject(id);
  }

  openNewProject(): void   { this.editingProject.set(null); this.showProjectForm.set(true); }

  openEditProject(): void {
    const p = this.project();
    if (!p) return;
    this.editingProject.set({ id: p.id, name: p.name, description: p.description, cutoffDate: p.cutoffDate, createdAt: p.createdAt, updatedAt: p.updatedAt });
    this.showProjectForm.set(true);
  }

  onProjectSaved(project: ProjectSummary): void {
    this.showProjectForm.set(false);
    this.loadProjects();
    this.selectProject(project.id);
  }

  deleteProject(): void {
    const p = this.project();
    if (!p || !confirm(`¿Eliminar el proyecto "${p.name}"? Esta acción no se puede deshacer.`)) return;
    this.api.deleteProject(p.id).subscribe({
      next: () => { this.project.set(null); this.loadProjects(); },
    });
  }

  // ── Actividades ────────────────────────────────────────────────────────────
  openNewActivity(): void  { this.editingActivity.set(null); this.showActivityForm.set(true); }

  openEditActivity(a: ActivityResponse): void { this.editingActivity.set(a); this.showActivityForm.set(true); }

  onActivitySaved(): void {
    this.showActivityForm.set(false);
    const p = this.project();
    if (p) this.selectProject(p.id);
  }

  deleteActivity(a: ActivityResponse): void {
    if (!confirm(`¿Eliminar la actividad "${a.name}"?`)) return;
    this.api.deleteActivity(a.id).subscribe({
      next: () => { const p = this.project(); if (p) this.selectProject(p.id); },
    });
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  indexClass(value: number | null | undefined): string {
    if (value == null) return 'text-slate-400';
    if (value >= 1)   return 'text-emerald-400';
    if (value >= 0.8) return 'text-amber-400';
    return 'text-rose-400';
  }

  indexBgClass(value: number | null | undefined): string {
    if (value == null) return 'bg-slate-700/50 border-slate-600';
    if (value >= 1)   return 'bg-emerald-500/10 border-emerald-500/30';
    if (value >= 0.8) return 'bg-amber-500/10 border-amber-500/30';
    return 'bg-rose-500/10 border-rose-500/30';
  }

  indexLabel(value: number | null | undefined, type: 'cpi' | 'spi'): string {
    if (value == null) return 'Sin datos';
    if (type === 'cpi') {
      if (value >= 1)   return 'Bajo presupuesto';
      if (value >= 0.8) return 'En riesgo';
      return 'Sobre presupuesto';
    }
    if (value >= 1)   return 'Adelantado';
    if (value >= 0.8) return 'En riesgo';
    return 'Retrasado';
  }
}
