import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DecimalPipe, CurrencyPipe } from '@angular/common';
import { ActivityResponse } from '../../../core/models/activity.model';

@Component({
  selector: 'app-activities-table',
  standalone: true,
  imports: [CommonModule, DecimalPipe, CurrencyPipe],
  template: `
    <div class="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">

      <!-- Table header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-700">
        <div>
          <h3 class="text-sm font-semibold text-slate-300 uppercase tracking-wider">Actividades</h3>
          <p class="text-xs text-slate-500 mt-0.5">{{ activities.length }} actividad(es) registrada(s)</p>
        </div>
        <button (click)="addActivity.emit()"
          class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm
                 font-medium rounded-lg transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          Nueva actividad
        </button>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        @if (activities.length === 0) {
          <div class="flex flex-col items-center justify-center py-16 text-slate-500">
            <svg class="w-12 h-12 mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
            <p class="text-sm font-medium">Sin actividades</p>
            <p class="text-xs mt-1">Agrega la primera actividad para comenzar el análisis EVM.</p>
          </div>
        } @else {
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left bg-slate-700/50">
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider whitespace-nowrap">Actividad</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">BAC</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-center whitespace-nowrap">% Plan</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-center whitespace-nowrap">% Real</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">PV</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">EV</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">AC</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">CV</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">SV</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-center whitespace-nowrap">CPI</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-center whitespace-nowrap">SPI</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">EAC</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-right whitespace-nowrap">VAC</th>
                <th class="px-4 py-3 text-slate-400 font-medium text-xs uppercase tracking-wider text-center whitespace-nowrap">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-700/50">
              @for (activity of activities; track activity.id) {
                <tr class="hover:bg-slate-700/30 transition-colors">
                  <td class="px-4 py-3 text-slate-100 font-medium whitespace-nowrap max-w-[200px] truncate"
                      [title]="activity.name">
                    {{ activity.name }}
                  </td>
                  <td class="px-4 py-3 text-slate-300 text-right whitespace-nowrap font-mono text-xs">
                    {{ activity.budgetAtCompletion | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-slate-300 text-xs">{{ activity.plannedProgressPercentage | number:'1.0-1' }}%</span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-slate-300 text-xs">{{ activity.actualProgressPercentage | number:'1.0-1' }}%</span>
                  </td>
                  <td class="px-4 py-3 text-blue-400 text-right whitespace-nowrap font-mono text-xs">
                    {{ (activity.indicators?.pv ?? 0) | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <td class="px-4 py-3 text-emerald-400 text-right whitespace-nowrap font-mono text-xs">
                    {{ (activity.indicators?.ev ?? 0) | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <td class="px-4 py-3 text-amber-400 text-right whitespace-nowrap font-mono text-xs">
                    {{ activity.actualCost | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <!-- CV -->
                  <td class="px-4 py-3 text-right whitespace-nowrap font-mono text-xs"
                      [class]="(activity.indicators?.cv ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                    {{ (activity.indicators?.cv ?? 0) | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <!-- SV -->
                  <td class="px-4 py-3 text-right whitespace-nowrap font-mono text-xs"
                      [class]="(activity.indicators?.sv ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                    {{ (activity.indicators?.sv ?? 0) | currency:'USD':'symbol':'1.0-0' }}
                  </td>
                  <!-- CPI badge -->
                  <td class="px-4 py-3 text-center">
                    @if (activity.indicators?.cpi != null) {
                      <span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold"
                        [class]="indexBadgeClass(activity.indicators!.cpi!)">
                        {{ activity.indicators!.cpi! | number:'1.2-2' }}
                      </span>
                    } @else {
                      <span class="text-slate-600 text-xs">—</span>
                    }
                  </td>
                  <!-- SPI badge -->
                  <td class="px-4 py-3 text-center">
                    @if (activity.indicators?.spi != null) {
                      <span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold"
                        [class]="indexBadgeClass(activity.indicators!.spi!)">
                        {{ activity.indicators!.spi! | number:'1.2-2' }}
                      </span>
                    } @else {
                      <span class="text-slate-600 text-xs">—</span>
                    }
                  </td>
                  <td class="px-4 py-3 text-slate-300 text-right whitespace-nowrap font-mono text-xs">
                    {{ activity.indicators?.eac != null ? (activity.indicators!.eac! | currency:'USD':'symbol':'1.0-0') : '—' }}
                  </td>
                  <td class="px-4 py-3 text-right whitespace-nowrap font-mono text-xs"
                      [class]="(activity.indicators?.vac ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'">
                    {{ activity.indicators?.vac != null ? (activity.indicators!.vac! | currency:'USD':'symbol':'1.0-0') : '—' }}
                  </td>
                  <!-- Acciones -->
                  <td class="px-4 py-3">
                    <div class="flex items-center justify-center gap-2">
                      <button (click)="editActivity.emit(activity)"
                        class="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                        title="Editar">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                        </svg>
                      </button>
                      <button (click)="deleteActivity.emit(activity)"
                        class="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                        title="Eliminar">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>
    </div>
  `
})
export class ActivitiesTableComponent {
  @Input() activities: ActivityResponse[] = [];
  @Output() addActivity = new EventEmitter<void>();
  @Output() editActivity = new EventEmitter<ActivityResponse>();
  @Output() deleteActivity = new EventEmitter<ActivityResponse>();

  indexBadgeClass(value: number): string {
    if (value >= 1) return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    if (value >= 0.8) return 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
    return 'bg-rose-500/20 text-rose-300 border border-rose-500/30';
  }
}
