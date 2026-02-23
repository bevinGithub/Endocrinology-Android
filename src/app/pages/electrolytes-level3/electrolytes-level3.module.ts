import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel3PageRoutingModule } from './electrolytes-level3-routing.module';

import { ElectrolytesLevel3Page } from './electrolytes-level3.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesLevel3PageRoutingModule
  ],
  declarations: [ElectrolytesLevel3Page]
})
export class ElectrolytesLevel3PageModule {}
