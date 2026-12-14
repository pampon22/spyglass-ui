import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import type ApexCharts from 'apexcharts';
import type { ApexOptions } from 'apexcharts';

@Component({
  standalone: false,
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.css']
})
export class PieChartComponent implements AfterViewInit, OnDestroy {

  @ViewChild('chart') chartElement!: ElementRef<HTMLElement>;
  private chart?: ApexCharts;
  private destroyed = false;

  ngAfterViewInit(): void {
    void this.renderChart();
  }

  private async renderChart(): Promise<void> {
    const { default: Chart } = await import('apexcharts');
    if (this.destroyed) return;
    this.chart = new Chart(this.chartElement.nativeElement, this.chartDetails);
    await this.chart.render();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.chart?.destroy();
  }

  chartSeries = [1, 2, 3, 4];

  chartLabels = ["Home", "Rent", "Car", "Vacation"];

  chartDetails: ApexOptions = {
    chart: { type: 'donut', toolbar: { show: true } },
    series: this.chartSeries,
    labels: this.chartLabels
  }
}
