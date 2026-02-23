import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidLevel2Page } from './thyroid-level2.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidLevel2PageRoutingModule {}
