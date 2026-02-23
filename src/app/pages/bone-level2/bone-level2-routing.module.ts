import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BoneLevel2Page } from './bone-level2.page';

const routes: Routes = [
  {
    path: '',
    component: BoneLevel2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BoneLevel2PageRoutingModule {}
