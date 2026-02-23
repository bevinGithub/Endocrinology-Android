import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PdfDetailsPageRoutingModule } from './pdf-details-routing.module';

import { PdfDetailsPage } from './pdf-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PdfDetailsPageRoutingModule
  ],
  declarations: [PdfDetailsPage]
})
export class PdfDetailsPageModule {}
