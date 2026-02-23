import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidLevel4PageRoutingModule } from './thyroid-level4-routing.module';

import { ThyroidLevel4Page } from './thyroid-level4.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidLevel4PageRoutingModule
  ],
  declarations: [ThyroidLevel4Page]
})
export class ThyroidLevel4PageModule {}
