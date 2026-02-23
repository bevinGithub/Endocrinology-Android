import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ParathyroidPageRoutingModule } from './parathyroid-routing.module';

import { ParathyroidPage } from './parathyroid.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ParathyroidPageRoutingModule
  ],
  declarations: [ParathyroidPage]
})
export class ParathyroidPageModule {}
