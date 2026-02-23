import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PituitaryPage } from './pituitary.page';

const routes: Routes = [
  {
    path: '',
    component: PituitaryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PituitaryPageRoutingModule {}
