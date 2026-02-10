// LineChartDatum과 동일한 구조를 가짐
export interface BarChartDatum {
  amount: number | string | null;
  unit: string;
}

export interface BarChartData {
  mainX: BarChartDatum[];
  mainY: BarChartDatum[];
}

export interface StackBarItem {
  value: number;
  label: string;
  color?: string;
}

export interface StackBarItemWithPercentage extends StackBarItem {
  percentage: number;
}

export interface BarChartSeries {
  data: BarChartData;
  color: string;
}
export interface StackBarChartData {
  mainX: BarChartDatum[];
  mainY: StackBarItem[];
}

export interface StackBarChartSeries {
  data: StackBarChartData;
  color: string;
}
