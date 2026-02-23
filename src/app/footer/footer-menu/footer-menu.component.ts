import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-footer-menu',
  templateUrl: './footer-menu.component.html',
  styleUrls: ['./footer-menu.component.scss'],
})
export class FooterMenuComponent implements OnInit {
  constructor(
    private router: Router, 
    private storage: Storage
  ) {}

  ngOnInit() {}

  userLogOut() {
    this.storage.clear();
    console.log('User logged out!');
    this.router.navigate(['/welcome']);
  }

  redirectHome() {
    return this.router.navigate(['/menu/user-home']);
  }

  redirectProfile() {
    return this.router.navigate(['/menu/profile']);
  }

  redirectSearch() {
    return this.router.navigate(['/menu/search']);
  }
}
