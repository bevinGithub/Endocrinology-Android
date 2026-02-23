import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FlowDiagramsPage } from './flow-diagrams.page';

const routes: Routes = [
  {
    path: '',
    component: FlowDiagramsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlowDiagramsPageRoutingModule {}
