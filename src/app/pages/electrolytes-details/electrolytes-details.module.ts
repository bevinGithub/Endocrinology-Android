import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesDetailsPageRoutingModule } from './electrolytes-details-routing.module';

import { ElectrolytesDetailsPage } from './electrolytes-details.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesDetailsPageRoutingModule
  ],
  declarations: [ElectrolytesDetailsPage]
})
export class ElectrolytesDetailsPageModule {}
