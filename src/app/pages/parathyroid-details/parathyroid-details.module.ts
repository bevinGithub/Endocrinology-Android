import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ParathyroidDetailsPageRoutingModule } from './parathyroid-details-routing.module';

import { ParathyroidDetailsPage } from './parathyroid-details.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ParathyroidDetailsPageRoutingModule
  ],
  declarations: [ParathyroidDetailsPage]
})
export class ParathyroidDetailsPageModule {}
