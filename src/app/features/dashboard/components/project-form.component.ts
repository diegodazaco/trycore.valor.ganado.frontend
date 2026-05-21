import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EvmApiService } from '../../../core/services/evm-api.service';
import { ProjectSummary } from '../../../core/models/project.model';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl">

        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 class="text-lg font-semibold text-slate-100">
            {{ editing ? 'Editar proyecto' : 'Nuevo proyecto' }}
          </h2>
          <button (click)="cancel.emit()" class="text-slate-400 hover:text-slate-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form [formGroup]="form" (ngSubmit)="submit()" class="p-6 space-y-4">

          <div>
            <label class="block text-sm font-medium text-slate-300 mb-1">Nombre *</label>
            <input formControlName="name" type="text" placeholder="Ej. Construcción Torre A"
              class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100
                     placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                     focus:ring-blue-500 transition-colors text-sm" />
            @if (form.get('name')?.invalid && form.get('name')?.touched) {
              <p class="text-rose-400 text-xs mt-1">El nombre es obligatorio.</p>
            }
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-300 mb-1">Descripción</label>
            <textarea formControlName="description" rows="3" placeholder="Descripción opcional del proyecto"
              class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100
                     placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                     focus:ring-blue-500 transition-colors text-sm resize-none"></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-300 mb-1">Fecha de corte *</label>
            <input formControlName="cutoffDate" type="datetime-local"
              class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100
                     focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                     transition-colors text-sm" />
            @if (form.get('cutoffDate')?.invalid && form.get('cutoffDate')?.touched) {
              <p class="text-rose-400 text-xs mt-1">La fecha de corte es obligatoria.</p>
            }
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-2">
            <button type="button" (click)="cancel.emit()"
              class="flex-1 px-4 py-2 rounded-lg border border-slate-600 text-slate-300 text-sm
                     hover:bg-slate-700 transition-colors">
              Cancelar
            </button>
            <button type="submit" [disabled]="form.invalid || saving"
              class="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium
                     hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              {{ saving ? 'Guardando...' : (editing ? 'Actualizar' : 'Crear proyecto') }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class ProjectFormComponent implements OnInit {
  @Input() editing: ProjectSummary | null = null;
  @Output() saved = new EventEmitter<ProjectSummary>();
  @Output() cancel = new EventEmitter<void>();

  private readonly api = inject(EvmApiService);
  private readonly fb = inject(FormBuilder);

  saving = false;

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    cutoffDate: ['', Validators.required],
  });

  ngOnInit(): void {
    if (this.editing) {
      const date = new Date(this.editing.cutoffDate);
      const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString().slice(0, 16);
      this.form.patchValue({
        name: this.editing.name,
        description: this.editing.description ?? '',
        cutoffDate: local,
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const { name, description, cutoffDate } = this.form.value;
    const payload = {
      name: name!,
      description: description || null,
      cutoffDate: new Date(cutoffDate!).toISOString(),
    };
    const request$ = this.editing
      ? this.api.updateProject(this.editing.id, payload)
      : this.api.createProject(payload);

    request$.subscribe({
      next: (project) => { this.saving = false; this.saved.emit(project); },
      error: () => { this.saving = false; },
    });
  }
}
