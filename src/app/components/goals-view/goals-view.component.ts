import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { APIService } from '../../services/api-service.service';
import { AddGoalComponent } from '../add-goal/add-goal.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Goal } from '../../models/goal.model';

@Component({
  standalone: false,
  selector: 'app-goals-view',
  templateUrl: './goals-view.component.html',
  styleUrls: ['./goals-view.component.css']
})
export class GoalsViewComponent implements OnInit, OnDestroy {

  private refreshTimer?: ReturnType<typeof setInterval>;

  goals: any = [];

  displayedColumns: string[] = ['description', 'amount_needed', 'amount_saved', 'complete_by', 'image_URL', 'action'];
  dataSource!: MatTableDataSource<Goal>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor( private service: APIService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.retrieveData();
    this.refreshTimer = setInterval(() => this.retrieveData(), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.refreshTimer);
  }

  retrieveData(): void {
      this.service.findAll().subscribe((data)=> { 
      this.goals = data;
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  openDialog(): void {
    this.dialog.open(AddGoalComponent, {
      width: '30%', height: '70%'
    }).afterClosed().subscribe(value => {
      if (value==='update') {
        this.retrieveData();
      }
    })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editGoal(row: Goal): void {
    this.dialog.open(AddGoalComponent, {
      width: '40%', data: row
    })
  }

  removeGoal(id: number): void {
    this.service.delete(id).subscribe();
    window.alert('Successfully deleted');
  }

}