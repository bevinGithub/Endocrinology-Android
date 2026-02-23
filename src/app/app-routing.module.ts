import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () =>
      import('./home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
  {
    path: 'welcome',
    loadChildren: () =>
      import('./pages/welcome/welcome.module').then((m) => m.WelcomePageModule),
  },
  {
    path: 'entry/:tab',
    loadChildren: () =>
      import('./pages/entry/entry.module').then((m) => m.EntryPageModule),
  },
  {
    path: 'user-home',
    loadChildren: () =>
      import('./pages/user-home/user-home.module').then(
        (m) => m.UserHomePageModule
      ),
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./pages/menu/menu.module').then((m) => m.MenuPageModule),
  },
  {
    path: 'terms-conditions',
    loadChildren: () =>
      import('./pages/terms-conditions/terms-conditions.module').then(
        (m) => m.TermsConditionsPageModule
      ),
  },
  {
    path: 'forgot-password',
    loadChildren: () =>
      import('./pages/forgot-password/forgot-password.module').then(
        (m) => m.ForgotPasswordPageModule
      ),
  },
  {
    path: 'activate-account',
    loadChildren: () =>
      import('./pages/activate-account/activate-account.module').then(
        (m) => m.ActivateAccountPageModule
      ),
  },
  {
    path: 'menu2',
    loadChildren: () =>
      import('./pages/menu2/menu2.module').then((m) => m.Menu2PageModule),
  },
  {
    path: 'pituitary-level2/:parentID',
    loadChildren: () =>
      import('./pages/pituitary-level2/pituitary-level2.module').then(
        (m) => m.PituitaryLevel2PageModule
      ),
  },
  {
    path: 'pituitary-details/:pageID',
    loadChildren: () =>
      import('./pages/pituitary-details/pituitary-details.module').then(
        (m) => m.PituitaryDetailsPageModule
      ),
  },
  {
    path: 'post-details/:postID',
    loadChildren: () =>
      import('./pages/post-details/post-details.module').then(
        (m) => m.PostDetailsPageModule
      ),
  },
  {
    path: 'diabetes-level2/:parentID',
    loadChildren: () =>
      import('./pages/diabetes-level2/diabetes-level2.module').then(
        (m) => m.DiabetesLevel2PageModule
      ),
  },
  {
    path: 'diabetes-details/:pageID',
    loadChildren: () =>
      import('./pages/diabetes-details/diabetes-details.module').then(
        (m) => m.DiabetesDetailsPageModule
      ),
  },
  {
    path: 'adrenals-level2/:parentID',
    loadChildren: () =>
      import('./pages/adrenals-level2/adrenals-level2.module').then(
        (m) => m.AdrenalsLevel2PageModule
      ),
  },
  {
    path: 'adrenal-details/:pageID',
    loadChildren: () =>
      import('./pages/adrenal-details/adrenal-details.module').then(
        (m) => m.AdrenalDetailsPageModule
      ),
  },
  {
    path: 'parathyroid-level2/:parentID',
    loadChildren: () =>
      import('./pages/parathyroid-level2/parathyroid-level2.module').then(
        (m) => m.ParathyroidLevel2PageModule
      ),
  },
  {
    path: 'parathyroid-details/:pageID',
    loadChildren: () =>
      import('./pages/parathyroid-details/parathyroid-details.module').then(
        (m) => m.ParathyroidDetailsPageModule
      ),
  },
  {
    path: 'bone-level2/:parentID',
    loadChildren: () =>
      import('./pages/bone-level2/bone-level2.module').then(
        (m) => m.BoneLevel2PageModule
      ),
  },
  {
    path: 'bone-details/:pageID',
    loadChildren: () =>
      import('./pages/bone-details/bone-details.module').then(
        (m) => m.BoneDetailsPageModule
      ),
  },
  {
    path: 'disclaimer',
    loadChildren: () =>
      import('./pages/disclaimer/disclaimer.module').then(
        (m) => m.DisclaimerPageModule
      ),
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('./pages/settings/settings.module').then(
        (m) => m.SettingsPageModule
      ),
  },

  {
    path: 'about-us',
    loadChildren: () =>
      import('./pages/about-us/about-us.module').then(
        (m) => m.AboutUsPageModule
      ),
  },
  {
    path: 'update-user-profile/:userID',
    loadChildren: () =>
      import('./pages/update-user-profile/update-user-profile.module').then(
        (m) => m.UpdateUserProfilePageModule
      ),
  },
  {
    path: 'profile-photo',
    loadChildren: () =>
      import('./pages/profile-photo/profile-photo.module').then(
        (m) => m.ProfilePhotoPageModule
      ),
  },
  {
    path: 'reset-password',
    loadChildren: () =>
      import('./pages/reset-password/reset-password.module').then(
        (m) => m.ResetPasswordPageModule
      ),
  },
  {
    path: 'miscellaneous-details/:pageID',
    loadChildren: () =>
      import('./pages/miscellaneous-details/miscellaneous-details.module').then(
        (m) => m.MiscellaneousDetailsPageModule
      ),
  },
  {
    path: 'pdf-details',
    loadChildren: () =>
      import('./pages/pdf-details/pdf-details.module').then(
        (m) => m.PdfDetailsPageModule
      ),
  },
  {
    path: 'electrolytes-level2/:parentID',
    loadChildren: () =>
      import('./pages/electrolytes-level2/electrolytes-level2.module').then(
        (m) => m.ElectrolytesLevel2PageModule
      ),
  },
  {
    path: 'electrolytes-level3/:parentID',
    loadChildren: () =>
      import('./pages/electrolytes-level3/electrolytes-level3.module').then(
        (m) => m.ElectrolytesLevel3PageModule
      ),
  },
  {
    path: 'electrolytes-details/:pageID',
    loadChildren: () =>
      import('./pages/electrolytes-details/electrolytes-details.module').then(
        (m) => m.ElectrolytesDetailsPageModule
      ),
  },
  {
    path: 'electrolytes-level4/:parentID',
    loadChildren: () =>
      import('./pages/electrolytes-level4/electrolytes-level4.module').then(
        (m) => m.ElectrolytesLevel4PageModule
      ),
  },
  {
    path: 'electrolytes-level5/:parentID',
    loadChildren: () =>
      import('./pages/electrolytes-level5/electrolytes-level5.module').then(
        (m) => m.ElectrolytesLevel5PageModule
      ),
  },
  {
    path: 'electrolytes-level6/:parentID',
    loadChildren: () =>
      import('./pages/electrolytes-level6/electrolytes-level6.module').then(
        (m) => m.ElectrolytesLevel6PageModule
      ),
  },
  {
    path: 'thyroid-level2/:parentID',
    loadChildren: () =>
      import('./pages/thyroid-level2/thyroid-level2.module').then(
        (m) => m.ThyroidLevel2PageModule
      ),
  },
  {
    path: 'thyroid-level3/:parentID',
    loadChildren: () =>
      import('./pages/thyroid-level3/thyroid-level3.module').then(
        (m) => m.ThyroidLevel3PageModule
      ),
  },
  {
    path: 'thyroid-details/:pageID',
    loadChildren: () =>
      import('./pages/thyroid-details/thyroid-details.module').then(
        (m) => m.ThyroidDetailsPageModule
      ),
  },
  {
    path: 'thyroid-level4/:parentID',
    loadChildren: () =>
      import('./pages/thyroid-level4/thyroid-level4.module').then(
        (m) => m.ThyroidLevel4PageModule
      ),
  },
  {
    path: 'thyroid-level5/:parentID',
    loadChildren: () =>
      import('./pages/thyroid-level5/thyroid-level5.module').then(
        (m) => m.ThyroidLevel5PageModule
      ),
  },
  {
    path: 'thyroid-level6/:parentID',
    loadChildren: () =>
      import('./pages/thyroid-level6/thyroid-level6.module').then(
        (m) => m.ThyroidLevel6PageModule
      ),
  },
  {
    path: 'favourites',
    loadChildren: () =>
      import('./pages/favourites/favourites.module').then(
        (m) => m.FavouritesPageModule
      ),
  },

  {
    path: 'landing',
    loadChildren: () =>
      import('./pages/landing/landing.module').then((m) => m.LandingPageModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
