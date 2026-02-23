import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DiabetesLevel2PageRoutingModule } from './diabetes-level2-routing.module';

import { DiabetesLevel2Page } from './diabetes-level2.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    DiabetesLevel2PageRoutingModule
  ],
  declarations: [DiabetesLevel2Page]
})
export class DiabetesLevel2PageModule {}
