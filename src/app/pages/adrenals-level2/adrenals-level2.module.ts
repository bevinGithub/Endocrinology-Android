import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdrenalsLevel2PageRoutingModule } from './adrenals-level2-routing.module';

import { AdrenalsLevel2Page } from './adrenals-level2.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    AdrenalsLevel2PageRoutingModule
  ],
  declarations: [AdrenalsLevel2Page]
})
export class AdrenalsLevel2PageModule {}
