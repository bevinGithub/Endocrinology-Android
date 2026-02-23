import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Platform } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  userInfo: any;

  constructor(
    private router: Router,
    private platform: Platform,
    private storage: Storage
  ) {
    this.storageInit(); 
    this.initializeApp();
  }

  async storageInit() {
    return await this.storage.create();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      // this.statusBar.styleDefault();
      // this.splashScreen.hide();
      this.storage.get('UserProfile').then((loggedIn: any) => {
        this.userInfo = loggedIn;
        if (this.userInfo == null) {
          this.router.navigate(['/welcome']);
        } else {
          this.router.navigate(['/landing']);
        }
      });
    });
  }
}
