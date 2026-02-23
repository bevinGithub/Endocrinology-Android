import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PituitaryLevel2Page } from './pituitary-level2.page';

const routes: Routes = [
  {
    path: '',
    component: PituitaryLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PituitaryLevel2PageRoutingModule {}
