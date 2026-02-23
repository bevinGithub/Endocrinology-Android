import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DiabetesPageRoutingModule } from './diabetes-routing.module';

import { DiabetesPage } from './diabetes.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    DiabetesPageRoutingModule
  ],
  declarations: [DiabetesPage]
})
export class DiabetesPageModule {}
