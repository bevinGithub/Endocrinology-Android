import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidLevel2PageRoutingModule } from './thyroid-level2-routing.module';

import { ThyroidLevel2Page } from './thyroid-level2.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidLevel2PageRoutingModule
  ],
  declarations: [ThyroidLevel2Page]
})
export class ThyroidLevel2PageModule {}
