import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DiabetesDetailsPage } from './diabetes-details.page';

const routes: Routes = [
  {
    path: '',
    component: DiabetesDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DiabetesDetailsPageRoutingModule {}
