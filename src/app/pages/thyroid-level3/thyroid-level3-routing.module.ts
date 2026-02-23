import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidLevel3Page } from './thyroid-level3.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidLevel3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidLevel3PageRoutingModule {}
