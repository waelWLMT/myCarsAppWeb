import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageVehiculeComponent } from './page-vehicule.component';

describe('PageVehiculeComponent', () => {
  let component: PageVehiculeComponent;
  let fixture: ComponentFixture<PageVehiculeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageVehiculeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageVehiculeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
