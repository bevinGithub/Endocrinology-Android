import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PdfDetailsPage } from './pdf-details.page';

const routes: Routes = [
  {
    path: '',
    component: PdfDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PdfDetailsPageRoutingModule {}
