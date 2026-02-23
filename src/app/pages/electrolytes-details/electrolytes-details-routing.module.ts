import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesDetailsPage } from './electrolytes-details.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesDetailsPageRoutingModule {}
