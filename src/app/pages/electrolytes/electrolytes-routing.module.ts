import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesPage } from './electrolytes.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesPageRoutingModule {}
