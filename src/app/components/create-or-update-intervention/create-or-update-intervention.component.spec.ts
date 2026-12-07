import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOrUpdateInterventionComponent } from './create-or-update-intervention.component';

describe('CreateOrUpdateInterventionComponent', () => {
  let component: CreateOrUpdateInterventionComponent;
  let fixture: ComponentFixture<CreateOrUpdateInterventionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOrUpdateInterventionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOrUpdateInterventionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
