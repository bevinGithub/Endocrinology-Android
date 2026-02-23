import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel5PageRoutingModule } from './electrolytes-level5-routing.module';

import { ElectrolytesLevel5Page } from './electrolytes-level5.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesLevel5PageRoutingModule
  ],
  declarations: [ElectrolytesLevel5Page]
})
export class ElectrolytesLevel5PageModule {}
