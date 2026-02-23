import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MiscellaneousPageRoutingModule } from './miscellaneous-routing.module';

import { MiscellaneousPage } from './miscellaneous.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    MiscellaneousPageRoutingModule
  ],
  declarations: [MiscellaneousPage]
})
export class MiscellaneousPageModule {}
