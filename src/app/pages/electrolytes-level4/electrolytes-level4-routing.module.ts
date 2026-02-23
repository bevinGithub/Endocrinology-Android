import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesLevel4Page } from './electrolytes-level4.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesLevel4Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesLevel4PageRoutingModule {}
