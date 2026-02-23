import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PituitaryLevel2PageRoutingModule } from './pituitary-level2-routing.module';

import { PituitaryLevel2Page } from './pituitary-level2.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    PituitaryLevel2PageRoutingModule
  ],
  declarations: [PituitaryLevel2Page]
})
export class PituitaryLevel2PageModule {}
