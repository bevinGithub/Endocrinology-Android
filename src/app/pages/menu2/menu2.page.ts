import { Component, OnInit } from '@angular/core';
import { MenuController, Platform } from '@ionic/angular';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-menu2',
  templateUrl: './menu2.page.html',
  styleUrls: ['./menu2.page.scss'],
  standalone: false,
})
export class Menu2Page implements OnInit {
  pages =  [
    {
      title: 'Home',
      url: 'welcome'
    },
    {
      title: 'Log In',
      url: 'entry/signin'
    },
    {
      title: 'Register',
      url: 'entry/signup'
    },
    {
      title: 'About Us',
      url: 'about-us',
    },
  ];

  url = environment.url;
  constructor(
    private menuController: MenuController,
    private router: Router,
    private storage: Storage,
    public platform: Platform,
    private http: HttpClient,
  ) { }

  ngOnInit() {
    this.menuController.enable(true);
  }

  loadPage(url: any) {
    console.log(url);
    this.router.navigate(['/menu2/' + url.page]);
  }
}
