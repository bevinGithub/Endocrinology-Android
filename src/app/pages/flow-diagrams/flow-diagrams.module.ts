import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FlowDiagramsPageRoutingModule } from './flow-diagrams-routing.module';

import { FlowDiagramsPage } from './flow-diagrams.page';
import { SharedModule } from 'src/app/footer/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    FlowDiagramsPageRoutingModule
  ],
  declarations: [FlowDiagramsPage]
})
export class FlowDiagramsPageModule {}
