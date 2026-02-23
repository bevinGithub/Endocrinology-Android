import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel2PageRoutingModule } from './electrolytes-level2-routing.module';

import { ElectrolytesLevel2Page } from './electrolytes-level2.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesLevel2PageRoutingModule
  ],
  declarations: [ElectrolytesLevel2Page]
})
export class ElectrolytesLevel2PageModule {}
