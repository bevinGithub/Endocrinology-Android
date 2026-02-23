import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PituitaryDetailsPage } from './pituitary-details.page';

const routes: Routes = [
  {
    path: '',
    component: PituitaryDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PituitaryDetailsPageRoutingModule {}
