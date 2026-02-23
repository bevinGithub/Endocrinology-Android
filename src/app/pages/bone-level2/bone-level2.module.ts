import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BoneLevel2PageRoutingModule } from './bone-level2-routing.module';

import { BoneLevel2Page } from './bone-level2.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    BoneLevel2PageRoutingModule
  ],
  declarations: [BoneLevel2Page]
})
export class BoneLevel2PageModule {}
