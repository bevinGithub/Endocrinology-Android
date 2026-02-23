import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidLevel4Page } from './thyroid-level4.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidLevel4Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidLevel4PageRoutingModule {}
