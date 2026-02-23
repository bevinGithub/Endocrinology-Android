import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UpdateUserProfilePageRoutingModule } from './update-user-profile-routing.module';

import { UpdateUserProfilePage } from './update-user-profile.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    UpdateUserProfilePageRoutingModule
  ],
  declarations: [UpdateUserProfilePage]
})
export class UpdateUserProfilePageModule {}
