import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BoneDetailsPageRoutingModule } from './bone-details-routing.module';

import { BoneDetailsPage } from './bone-details.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    BoneDetailsPageRoutingModule
  ],
  declarations: [BoneDetailsPage]
})
export class BoneDetailsPageModule {}
