import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ThyroidLevel5PageRoutingModule } from './thyroid-level5-routing.module';

import { ThyroidLevel5Page } from './thyroid-level5.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ThyroidLevel5PageRoutingModule
  ],
  declarations: [ThyroidLevel5Page]
})
export class ThyroidLevel5PageModule {}
