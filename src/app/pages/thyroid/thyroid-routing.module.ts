import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ThyroidPage } from './thyroid.page';

const routes: Routes = [
  {
    path: '',
    component: ThyroidPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ThyroidPageRoutingModule {}
