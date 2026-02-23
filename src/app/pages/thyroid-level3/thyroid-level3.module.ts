import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidLevel3PageRoutingModule } from './thyroid-level3-routing.module';

import { ThyroidLevel3Page } from './thyroid-level3.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidLevel3PageRoutingModule
  ],
  declarations: [ThyroidLevel3Page]
})
export class ThyroidLevel3PageModule {}
