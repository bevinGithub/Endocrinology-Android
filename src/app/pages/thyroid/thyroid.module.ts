import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidPageRoutingModule } from './thyroid-routing.module';

import { ThyroidPage } from './thyroid.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidPageRoutingModule
  ],
  declarations: [ThyroidPage]
})
export class ThyroidPageModule {}
