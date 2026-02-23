import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ParathyroidDetailsPage } from './parathyroid-details.page';

const routes: Routes = [
  {
    path: '',
    component: ParathyroidDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ParathyroidDetailsPageRoutingModule {}
