import { isStandalone, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ElectrolytesPageRoutingModule } from './electrolytes-routing.module';

import { ElectrolytesPage } from './electrolytes.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ElectrolytesPageRoutingModule
  ],
  declarations: [ElectrolytesPage]
})
export class ElectrolytesPageModule {}
