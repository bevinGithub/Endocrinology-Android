import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PituitaryDetailsPageRoutingModule } from './pituitary-details-routing.module';

import { PituitaryDetailsPage } from './pituitary-details.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    PituitaryDetailsPageRoutingModule
  ],
  declarations: [PituitaryDetailsPage]
})
export class PituitaryDetailsPageModule {}
