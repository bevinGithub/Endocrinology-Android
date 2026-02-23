import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.page.html',
  styleUrls: ['./user-home.page.scss'],
  standalone: false,
})
export class UserHomePage implements OnInit {
  pageContent: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: Storage,
    private menuController: MenuController
  ) {
    this.getHomeContent();
  }

  ngOnInit() {
    this.menuController.enable(true);
  }

  getHomeContent() {
    this.http
      .get(this.apiUrl + 'pages/24143?_embedded=1')
      .subscribe((data: any) => {
        console.log(data);
        this.pageContent = data;
      });
  }
}
