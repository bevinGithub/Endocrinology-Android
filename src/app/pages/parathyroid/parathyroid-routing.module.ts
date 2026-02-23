import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ParathyroidPage } from './parathyroid.page';

const routes: Routes = [
  {
    path: '',
    component: ParathyroidPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ParathyroidPageRoutingModule {}
