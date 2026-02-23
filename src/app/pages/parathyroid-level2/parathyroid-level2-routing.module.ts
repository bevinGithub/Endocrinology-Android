import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ParathyroidLevel2Page } from './parathyroid-level2.page';

const routes: Routes = [
  {
    path: '',
    component: ParathyroidLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ParathyroidLevel2PageRoutingModule {}
