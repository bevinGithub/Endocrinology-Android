import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel4PageRoutingModule } from './electrolytes-level4-routing.module';

import { ElectrolytesLevel4Page } from './electrolytes-level4.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesLevel4PageRoutingModule
  ],
  declarations: [ElectrolytesLevel4Page]
})
export class ElectrolytesLevel4PageModule {}
