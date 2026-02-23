import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DiabetesDetailsPageRoutingModule } from './diabetes-details-routing.module';

import { DiabetesDetailsPage } from './diabetes-details.page';

import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    DiabetesDetailsPageRoutingModule
  ],
  declarations: [DiabetesDetailsPage]
})
export class DiabetesDetailsPageModule {}
