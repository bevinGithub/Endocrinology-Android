import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DiabetesLevel3PageRoutingModule } from './diabetes-level3-routing.module';

import { DiabetesLevel3Page } from './diabetes-level3.page';

import { MenuComponent } from '../../footer/menu/menu.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DiabetesLevel3PageRoutingModule
  ],
  declarations: [DiabetesLevel3Page, MenuComponent]
})
export class DiabetesLevel3PageModule {}
