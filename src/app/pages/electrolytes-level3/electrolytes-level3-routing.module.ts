import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesLevel3Page } from './electrolytes-level3.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesLevel3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesLevel3PageRoutingModule {}
