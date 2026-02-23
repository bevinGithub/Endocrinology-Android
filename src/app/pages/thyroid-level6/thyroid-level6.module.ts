import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidLevel6PageRoutingModule } from './thyroid-level6-routing.module';

import { ThyroidLevel6Page } from './thyroid-level6.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidLevel6PageRoutingModule
  ],
  declarations: [ThyroidLevel6Page]
})
export class ThyroidLevel6PageModule {}
