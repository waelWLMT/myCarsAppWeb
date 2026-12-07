import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOrUpdateVehiculeComponent } from './create-or-update-vehicule.component';

describe('CreateOrUpdateVehiculeComponent', () => {
  let component: CreateOrUpdateVehiculeComponent;
  let fixture: ComponentFixture<CreateOrUpdateVehiculeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOrUpdateVehiculeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOrUpdateVehiculeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
