import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdrenalDetailsPage } from './adrenal-details.page';

const routes: Routes = [
  {
    path: '',
    component: AdrenalDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdrenalDetailsPageRoutingModule {}
