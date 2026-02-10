export interface BarChartDatum {
  amount: number | string | null;
  unit: string;
}

export interface BarChartData {
  mainX: BarChartDatum[];
  mainY: BarChartDatum[];
}

export interface BarChartSeries {
  data: BarChartData;
  color: string;
}

export interface BarStackChartDatum {
  amount: number | string | null;
  unit: string;
}

export interface BarChartData {
  mainX: BarStackChartDatum[];
  mainY: BarStackChartDatum[];
}

export interface BarChartSeries {
  data: BarChartData;
  color: string;
}
