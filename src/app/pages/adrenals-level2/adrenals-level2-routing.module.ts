import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdrenalsLevel2Page } from './adrenals-level2.page';

const routes: Routes = [
  {
    path: '',
    component: AdrenalsLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdrenalsLevel2PageRoutingModule {}
