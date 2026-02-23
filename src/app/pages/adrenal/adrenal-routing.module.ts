import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdrenalPage } from './adrenal.page';

const routes: Routes = [
  {
    path: '',
    component: AdrenalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdrenalPageRoutingModule {}
