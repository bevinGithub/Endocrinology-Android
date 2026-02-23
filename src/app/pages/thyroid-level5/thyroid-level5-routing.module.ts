import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidLevel5Page } from './thyroid-level5.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidLevel5Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidLevel5PageRoutingModule {}
