import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import ApexCharts, { ApexOptions } from 'apexcharts';
import { APIService } from '../../services/api-service.service';

@Component({
  standalone: false,
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.css']
})
export class PieChartComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('chart') chartElement!: ElementRef<HTMLElement>;
  private chart?: ApexCharts;

  ngAfterViewInit(): void {
    this.chart = new ApexCharts(this.chartElement.nativeElement, this.chartDetails);
    void this.chart.render();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  goals: any = [];
  chartSeries = [1, 2, 3, 4];

  chartLabels = ["Home", "Rent", "Car", "Vacation"];

  chartDetails: ApexOptions = {
    chart: { type: 'donut', toolbar: { show: true } },
    series: this.chartSeries,
    labels: this.chartLabels
  }

  constructor(private service: APIService) { }

  ngOnInit(): void {
    this.populateArrays();
  }
    
  populateArrays(): any {
    this.service.getPieValues().subscribe((value:any)=> {
      this.goals = value;
      const values = [];

      for (let index = 0; index < this.goals.length; index++) {
        values.push(this.goals[index][1]);
        console.log(this.chartSeries);
      }
      return values;
    });
    
  }

}
