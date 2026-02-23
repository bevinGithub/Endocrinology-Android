import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DiabetesLevel2Page } from './diabetes-level2.page';

const routes: Routes = [
  {
    path: '',
    component: DiabetesLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DiabetesLevel2PageRoutingModule {}
