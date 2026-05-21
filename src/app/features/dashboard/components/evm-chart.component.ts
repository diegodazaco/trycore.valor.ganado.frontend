import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { ActivityResponse } from '../../../core/models/activity.model';

@Component({
  selector: 'app-evm-chart',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  template: `
    <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <h3 class="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
        Comparación PV · EV · AC por Actividad
      </h3>
      @if (activities.length === 0) {
        <div class="flex flex-col items-center justify-center h-48 text-slate-500">
          <svg class="w-10 h-10 mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
          </svg>
          <p class="text-sm">Agrega actividades para ver la gráfica</p>
        </div>
      } @else {
        <div style="position:relative; height:300px">
          <canvas baseChart [data]="chartData" [options]="chartOptions" [type]="'bar'"></canvas>
        </div>
        <!-- Leyenda personalizada -->
        <div class="flex items-center gap-6 mt-4 justify-center">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-sm inline-block" style="background:#3b82f6"></span>
            <span class="text-xs text-slate-400">Valor Planificado (PV)</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-sm inline-block" style="background:#10b981"></span>
            <span class="text-xs text-slate-400">Valor Ganado (EV)</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-sm inline-block" style="background:#f59e0b"></span>
            <span class="text-xs text-slate-400">Costo Real (AC)</span>
          </div>
        </div>
      }
    </div>
  `
})
export class EvmChartComponent implements OnChanges {
  @Input() activities: ActivityResponse[] = [];

  chartData: ChartData<'bar'> = { labels: [], datasets: [] };

  chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        borderColor: '#334155',
        borderWidth: 1,
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: $${(ctx.parsed.y ?? 0).toLocaleString('es-CO')}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8', font: { size: 11 } },
        grid: { color: '#1e293b' },
      },
      y: {
        ticks: {
          color: '#94a3b8',
          font: { size: 11 },
          callback: (value) => `$${Number(value).toLocaleString('es-CO')}`,
        },
        grid: { color: '#334155' },
      },
    },
  };

  ngOnChanges(): void {
    this.buildChart();
  }

  private buildChart(): void {
    const labels = this.activities.map((a) =>
      a.name.length > 18 ? a.name.slice(0, 16) + '…' : a.name
    );
    const pvData = this.activities.map((a) => a.indicators?.pv ?? 0);
    const evData = this.activities.map((a) => a.indicators?.ev ?? 0);
    const acData = this.activities.map((a) => a.actualCost);

    this.chartData = {
      labels,
      datasets: [
        {
          label: 'Valor Planificado (PV)',
          data: pvData,
          backgroundColor: 'rgba(59,130,246,0.75)',
          borderColor: '#3b82f6',
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: 'Valor Ganado (EV)',
          data: evData,
          backgroundColor: 'rgba(16,185,129,0.75)',
          borderColor: '#10b981',
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: 'Costo Real (AC)',
          data: acData,
          backgroundColor: 'rgba(245,158,11,0.75)',
          borderColor: '#f59e0b',
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };
  }
}
