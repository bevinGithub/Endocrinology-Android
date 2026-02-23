import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DiabetesLevel3Page } from './diabetes-level3.page';

const routes: Routes = [
  {
    path: '',
    component: DiabetesLevel3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DiabetesLevel3PageRoutingModule {}
