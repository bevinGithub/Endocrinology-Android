import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesLevel6Page } from './electrolytes-level6.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesLevel6Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesLevel6PageRoutingModule {}
