import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Menu2Page } from './menu2.page';

const routes: Routes = [
  {
    path: '',
    component: Menu2Page,
    children: [
      {
        path: 'disclaimer',
        loadChildren: () => import('../disclaimer/disclaimer.module').then( m => m.DisclaimerPageModule)
      },
      {
        path: 'welcome',
        loadChildren: () => import('../welcome/welcome.module').then( m => m.WelcomePageModule)
      },
      {
        path: 'entry/:tab',
        loadChildren: () => import('../entry/entry.module').then( m => m.EntryPageModule)
      },
      {
        path: 'entry/:tab',
        loadChildren: () => import('../entry/entry.module').then( m => m.EntryPageModule)
      },
      {
        path: 'about-us',
        loadChildren: () => import('../about-us/about-us.module').then( m => m.AboutUsPageModule)
      },
    ]
  },
  {
    path: 'menu',
    redirectTo: 'menu/user-home'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Menu2PageRoutingModule {}
