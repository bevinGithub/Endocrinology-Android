import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidDetailsPageRoutingModule } from './thyroid-details-routing.module';

import { ThyroidDetailsPage } from './thyroid-details.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidDetailsPageRoutingModule
  ],
  declarations: [ThyroidDetailsPage]
})
export class ThyroidDetailsPageModule {}
