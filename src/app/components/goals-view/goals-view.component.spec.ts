import { APIService } from '../../services/api-service.service';
import { of } from 'rxjs';
import { AppModule } from '../../app.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoalsViewComponent } from './goals-view.component';

describe('GoalsViewComponent', () => {
  let component: GoalsViewComponent;
  let fixture: ComponentFixture<GoalsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{ provide: APIService, useValue: { findAll: () => of([]) } }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoalsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
