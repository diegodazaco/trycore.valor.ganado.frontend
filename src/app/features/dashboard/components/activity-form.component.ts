import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EvmApiService } from '../../../core/services/evm-api.service';
import { ActivityResponse } from '../../../core/models/activity.model';

@Component({
  selector: 'app-activity-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl">

        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-slate-700">
          <div>
            <h2 class="text-lg font-semibold text-slate-100">
              {{ editing ? 'Editar actividad' : 'Nueva actividad' }}
            </h2>
            <p class="text-slate-400 text-xs mt-0.5">Los indicadores EVM se calcularán automáticamente.</p>
          </div>
          <button (click)="cancel.emit()" class="text-slate-400 hover:text-slate-100 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form [formGroup]="form" (ngSubmit)="submit()" class="p-6 space-y-4">

          <div>
            <label class="block text-sm font-medium text-slate-300 mb-1">Nombre de la actividad *</label>
            <input formControlName="name" type="text" placeholder="Ej. Cimentación"
              class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100
                     placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                     focus:ring-blue-500 text-sm transition-colors" />
            @if (form.get('name')?.invalid && form.get('name')?.touched) {
              <p class="text-rose-400 text-xs mt-1">El nombre es obligatorio.</p>
            }
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1">
                BAC
                <span class="text-slate-500 font-normal">(Presupuesto total)</span>
              </label>
              <div class="relative">
                <span class="absolute left-3 top-2 text-slate-400 text-sm">$</span>
                <input formControlName="budgetAtCompletion" type="number" min="0" step="0.01" placeholder="50000"
                  class="w-full bg-slate-700 border border-slate-600 rounded-lg pl-7 pr-3 py-2 text-slate-100
                         placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                         focus:ring-blue-500 text-sm transition-colors" />
              </div>
              @if (form.get('budgetAtCompletion')?.invalid && form.get('budgetAtCompletion')?.touched) {
                <p class="text-rose-400 text-xs mt-1">Requerido y mayor a 0.</p>
              }
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1">
                AC
                <span class="text-slate-500 font-normal">(Costo real)</span>
              </label>
              <div class="relative">
                <span class="absolute left-3 top-2 text-slate-400 text-sm">$</span>
                <input formControlName="actualCost" type="number" min="0" step="0.01" placeholder="32000"
                  class="w-full bg-slate-700 border border-slate-600 rounded-lg pl-7 pr-3 py-2 text-slate-100
                         placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                         focus:ring-blue-500 text-sm transition-colors" />
              </div>
              @if (form.get('actualCost')?.invalid && form.get('actualCost')?.touched) {
                <p class="text-rose-400 text-xs mt-1">Requerido y mayor o igual a 0.</p>
              }
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1">
                % Planificado
                <span class="text-slate-500 font-normal">(0–100)</span>
              </label>
              <div class="relative">
                <input formControlName="plannedProgressPercentage" type="number" min="0" max="100" step="0.01"
                  placeholder="60"
                  class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 pr-7 py-2 text-slate-100
                         placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                         focus:ring-blue-500 text-sm transition-colors" />
                <span class="absolute right-3 top-2 text-slate-400 text-sm">%</span>
              </div>
              @if (form.get('plannedProgressPercentage')?.invalid && form.get('plannedProgressPercentage')?.touched) {
                <p class="text-rose-400 text-xs mt-1">Requerido (0–100).</p>
              }
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1">
                % Real
                <span class="text-slate-500 font-normal">(0–100)</span>
              </label>
              <div class="relative">
                <input formControlName="actualProgressPercentage" type="number" min="0" max="100" step="0.01"
                  placeholder="50"
                  class="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 pr-7 py-2 text-slate-100
                         placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1
                         focus:ring-blue-500 text-sm transition-colors" />
                <span class="absolute right-3 top-2 text-slate-400 text-sm">%</span>
              </div>
              @if (form.get('actualProgressPercentage')?.invalid && form.get('actualProgressPercentage')?.touched) {
                <p class="text-rose-400 text-xs mt-1">Requerido (0–100).</p>
              }
            </div>
          </div>

          <!-- Helper text -->
          <div class="bg-slate-700/50 rounded-lg p-3 text-xs text-slate-400">
            <span class="font-medium text-slate-300">EVM:</span>
            PV = BAC × %Plan &nbsp;|&nbsp; EV = BAC × %Real &nbsp;|&nbsp;
            CPI = EV / AC &nbsp;|&nbsp; SPI = EV / PV
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-1">
            <button type="button" (click)="cancel.emit()"
              class="flex-1 px-4 py-2 rounded-lg border border-slate-600 text-slate-300 text-sm
                     hover:bg-slate-700 transition-colors">
              Cancelar
            </button>
            <button type="submit" [disabled]="form.invalid || saving"
              class="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium
                     hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              {{ saving ? 'Guardando...' : (editing ? 'Actualizar' : 'Agregar actividad') }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class ActivityFormComponent implements OnInit {
  @Input() projectId!: string;
  @Input() editing: ActivityResponse | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  private readonly api = inject(EvmApiService);
  private readonly fb = inject(FormBuilder);

  saving = false;

  form = this.fb.group({
    name: ['', Validators.required],
    budgetAtCompletion: [null as number | null, [Validators.required, Validators.min(0.01)]],
    actualCost: [null as number | null, [Validators.required, Validators.min(0)]],
    plannedProgressPercentage: [null as number | null, [Validators.required, Validators.min(0), Validators.max(100)]],
    actualProgressPercentage: [null as number | null, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  ngOnInit(): void {
    if (this.editing) {
      this.form.patchValue({
        name: this.editing.name,
        budgetAtCompletion: this.editing.budgetAtCompletion,
        actualCost: this.editing.actualCost,
        plannedProgressPercentage: this.editing.plannedProgressPercentage,
        actualProgressPercentage: this.editing.actualProgressPercentage,
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving = true;
    const payload = {
      name: this.form.value.name!,
      budgetAtCompletion: Number(this.form.value.budgetAtCompletion),
      actualCost: Number(this.form.value.actualCost),
      plannedProgressPercentage: Number(this.form.value.plannedProgressPercentage),
      actualProgressPercentage: Number(this.form.value.actualProgressPercentage),
    };
    const request$ = this.editing
      ? this.api.updateActivity(this.editing.id, payload)
      : this.api.createActivity(this.projectId, payload);

    request$.subscribe({
      next: () => { this.saving = false; this.saved.emit(); },
      error: () => { this.saving = false; },
    });
  }
}
