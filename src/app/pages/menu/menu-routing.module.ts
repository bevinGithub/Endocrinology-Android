import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuPage } from './menu.page';

const routes: Routes = [
  {
    path: '',
    component: MenuPage,
    children: [
      {
        path: 'user-home',
        loadChildren: () => import('../user-home/user-home.module').then( m => m.UserHomePageModule)
      },
      {
        path: 'pituitary',
        loadChildren: () => import('../pituitary/pituitary.module').then( m => m.PituitaryPageModule)
      },
      {
        path: 'parathyroid',
        loadChildren: () => import('../parathyroid/parathyroid.module').then( m => m.ParathyroidPageModule)
      },
      {
        path: 'thyroid',
        loadChildren: () => import('../thyroid/thyroid.module').then( m => m.ThyroidPageModule)
      },
      {
        path: 'diabetes',
        loadChildren: () => import('../diabetes/diabetes.module').then( m => m.DiabetesPageModule)
      },
      {
        path: 'adrenal',
        loadChildren: () => import('../adrenal/adrenal.module').then( m => m.AdrenalPageModule)
      },
      {
        path: 'bone',
        loadChildren: () => import('../bone/bone.module').then( m => m.BonePageModule)
      },
      {
        path: 'electrolytes',
        loadChildren: () => import('../electrolytes/electrolytes.module').then( m => m.ElectrolytesPageModule)
      },
      {
        path: 'miscellaneous',
        loadChildren: () => import('../miscellaneous/miscellaneous.module').then( m => m.MiscellaneousPageModule)
      },
      {
        path: 'flow-diagrams',
        loadChildren: () => import('../flow-diagrams/flow-diagrams.module').then( m => m.FlowDiagramsPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../profile/profile.module').then( m => m.ProfilePageModule)
      },
      {
        path: 'search',
        loadChildren: () => import('../search/search.module').then( m => m.SearchPageModule)
      },
      {
        path: 'favourites',
        loadChildren: () => import('../favourites/favourites.module').then( m => m.FavouritesPageModule)
      },
      {
        path: 'disclaimer',
        loadChildren: () => import('../disclaimer/disclaimer.module').then( m => m.DisclaimerPageModule)
      },
      {
        path: 'sponsors',
        loadChildren: () => import('../sponsors/sponsors.module').then( m => m.SponsorsPageModule)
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
export class MenuPageRoutingModule {}
