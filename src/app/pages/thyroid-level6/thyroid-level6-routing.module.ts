import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidLevel6Page } from './thyroid-level6.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidLevel6Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidLevel6PageRoutingModule {}
