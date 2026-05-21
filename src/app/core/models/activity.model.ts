export interface EvmIndicators {
  pv: number;
  ev: number;
  cv: number;
  sv: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  vac: number | null;
  cpiInterpretation: string;
  spiInterpretation: string;
}

export interface ActivityResponse {
  id: string;
  projectId: string;
  name: string;
  budgetAtCompletion: number;
  plannedProgressPercentage: number;
  actualProgressPercentage: number;
  actualCost: number;
  indicators: EvmIndicators | null;
}

export interface CreateActivityRequest {
  name: string;
  budgetAtCompletion: number;
  plannedProgressPercentage: number;
  actualProgressPercentage: number;
  actualCost: number;
}

export type UpdateActivityRequest = CreateActivityRequest;
