import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ParathyroidLevel2PageRoutingModule } from './parathyroid-level2-routing.module';

import { ParathyroidLevel2Page } from './parathyroid-level2.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ParathyroidLevel2PageRoutingModule
  ],
  declarations: [ParathyroidLevel2Page]
})
export class ParathyroidLevel2PageModule {}
