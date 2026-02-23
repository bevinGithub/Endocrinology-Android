import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BonePage } from './bone.page';

const routes: Routes = [
  {
    path: '',
    component: BonePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BonePageRoutingModule {}
