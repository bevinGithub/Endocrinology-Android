import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BoneDetailsPage } from './bone-details.page';

const routes: Routes = [
  {
    path: '',
    component: BoneDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BoneDetailsPageRoutingModule {}
