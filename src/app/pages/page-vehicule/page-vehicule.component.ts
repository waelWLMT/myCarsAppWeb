import { Component } from '@angular/core';
import { CreateOrUpdateVehiculeComponent } from '../../components/create-or-update-vehicule/create-or-update-vehicule.component';
import { ListVehiculesComponent } from '../../components/list-vehicules/list-vehicules.component';

@Component({
  selector: 'app-page-vehicule',
  imports: [CreateOrUpdateVehiculeComponent, ListVehiculesComponent],
  templateUrl: './page-vehicule.component.html',
  styleUrl: './page-vehicule.component.css'
})
export class PageVehiculeComponent {

}
