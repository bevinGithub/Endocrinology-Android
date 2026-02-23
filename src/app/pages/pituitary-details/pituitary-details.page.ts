import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-pituitary-details',
  templateUrl: './pituitary-details.page.html',
  styleUrls: ['./pituitary-details.page.scss'],
  standalone: false,
})
export class PituitaryDetailsPage implements OnInit {
  pages: any;
  page: any;
  pageID: any;
  cardinalPoints: any;
  management: any;
  cardinalID: any;
  managementID: any;

  apiUrl = environment.apiUrl;
  url = environment.url;
  favourite: any;

  showCardinal1: boolean = true;
  showCardinal2: boolean = false;
  showCard2: boolean = false;

  showMgt1: boolean = true;
  showMgt2: boolean = false;
  showMgtCard2: boolean = false;
  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: Storage,
    private activateRoute: ActivatedRoute,
    private toastController: ToastController
  ) {
    this.showCardinal1 = true;
    this.showCardinal2 = false;
    this.showCard2 = false;

    this.showMgt1 = true;
    this.showMgt2 = false;
    this.showMgtCard2 = false;

    this.pageID = this.activateRoute.snapshot.paramMap.get('pageID');
    this.http
      .get(
        this.apiUrl +
          'pages/' +
          this.pageID +
          '?_embed=1&orderby=date&order=asc'
      )
      .subscribe((data: any) => {
        console.log(data);
        this.page = data;

        this.http
          .get(this.apiUrl + 'categories/?slug=' + this.page.category_name_one)
          .subscribe((cat: any) => {
            console.log(cat[0].id);
            this.cardinalID = cat[0].id;
            // get Cardinal Points
            this.http
              .get(
                this.apiUrl +
                  'posts/?categories=' +
                  this.cardinalID +
                  '&_embed=1&orderby=date&order=asc'
              )
              .subscribe((posts: any) => {
                console.log(posts);
                this.cardinalPoints = posts;
              });
          });

        // get Management
        this.http
          .get(this.apiUrl + 'categories/?slug=' + this.page.category_name_two)
          .subscribe((cat: any) => {
            console.log(cat[0].id);
            this.cardinalID = cat[0].id;
            // get Management
            this.http
              .get(
                this.apiUrl +
                  'posts/?categories=' +
                  this.cardinalID +
                  '&_embed=1&orderby=date&order=asc'
              )
              .subscribe((manPosts: any) => {
                console.log(manPosts);
                this.management = manPosts;
              });
          });
      });
  }

  ngOnInit() {}

  ionViewWillEnter() {}

  viewCardinalPoints() {
    this.showCardinal1 = false;
    this.showCardinal2 = true;
    this.showCard2 = true;
  }
  closeCardinalPoints() {
    this.showCardinal1 = true;
    this.showCardinal2 = false;
    this.showCard2 = false;
  }
  viewManagement() {
        this.showMgt1 = false;
        this.showMgt2 = true;
        this.showMgtCard2 = true;
  }

  closeManagementBtn() {
    this.showMgt1 = true;
    this.showMgt2 = false;
    this.showMgtCard2 = false;
  }
}
