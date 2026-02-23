import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MiscellaneousDetailsPageRoutingModule } from './miscellaneous-details-routing.module';

import { MiscellaneousDetailsPage } from './miscellaneous-details.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    MiscellaneousDetailsPageRoutingModule
  ],
  declarations: [MiscellaneousDetailsPage]
})
export class MiscellaneousDetailsPageModule {}
