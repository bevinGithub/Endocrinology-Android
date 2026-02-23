import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel6PageRoutingModule } from './electrolytes-level6-routing.module';

import { ElectrolytesLevel6Page } from './electrolytes-level6.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesLevel6PageRoutingModule
  ],
  declarations: [ElectrolytesLevel6Page]
})
export class ElectrolytesLevel6PageModule {}
