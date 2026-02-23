import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MiscellaneousDetailsPage } from './miscellaneous-details.page';

const routes: Routes = [
  {
    path: '',
    component: MiscellaneousDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MiscellaneousDetailsPageRoutingModule {}
