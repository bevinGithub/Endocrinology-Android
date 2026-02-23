import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ElectrolytesLevel5Page } from './electrolytes-level5.page';

const routes: Routes = [
  {
    path: '',
    component: ElectrolytesLevel5Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectrolytesLevel5PageRoutingModule {}
