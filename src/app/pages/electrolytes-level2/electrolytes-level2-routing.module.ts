import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesLevel2Page } from './electrolytes-level2.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesLevel2PageRoutingModule {}
