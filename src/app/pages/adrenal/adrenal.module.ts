import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdrenalPageRoutingModule } from './adrenal-routing.module';

import { AdrenalPage } from './adrenal.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    AdrenalPageRoutingModule
  ],
  declarations: [AdrenalPage]
})
export class AdrenalPageModule {}
