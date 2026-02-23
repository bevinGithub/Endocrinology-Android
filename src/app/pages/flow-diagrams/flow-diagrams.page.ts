import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';

import { Browser } from '@capacitor/browser';
import { IonHeader, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-flow-diagrams',
  templateUrl: './flow-diagrams.page.html',
  styleUrls: ['./flow-diagrams.page.scss'],
  standalone: false,
})
export class FlowDiagramsPage implements OnInit {
  categoryID: any;
  category2ID: any;
  pdfData: any;
  pages: any;
  posts: any;
  postsTwo: any;
  page: any;
  pageID: any;
  cardinalPoints: any;
  management: any;
  cardinalID: any;
  managementID: any;
  cardinalHide: boolean;
  manageHide: boolean;

  closeCardinal: boolean;
  closeManagement: boolean;

  isHiddenCard: boolean;
  isHiddenMan: boolean;

  // isDisplayedCard: boolean;
  // isDisplayedMan: boolean;

  showCardinal1: boolean = true;
  showCardinal2: boolean = false;
  showCard2: boolean = false;

  showMgt1: boolean = true;
  showMgt2: boolean = false;
  showMgtCard2: boolean = false;

  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private activateRoute: ActivatedRoute
  ) {
    this.cardinalHide = true;
    this.manageHide = true;

    this.closeCardinal = false;
    this.closeManagement = false;

    this.isHiddenCard = true;
    this.isHiddenMan = true;

    this.showCardinal1 = true;
    this.showCardinal2 = false;
    this.showCard2 = false;

    this.showMgt1 = true;
    this.showMgt2 = false;
    this.showMgtCard2 = false;

    // this.categoryID = '131';
    // this.http.get(this.apiUrl + 'posts/?categories=' + this.categoryID + '&_embed=1&orderby=date&order=asc').subscribe((data: any) => {
    //   console.log(data);
    //   this.posts = data;
    // });

    // this.category2ID = '132';
    // this.http.get(this.apiUrl + 'posts/?categories=' + this.category2ID + '&_embed=1&orderby=date&order=asc').subscribe((data: any) => {
    //   console.log(data);
    //   this.postsTwo = data;
    // });
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.cardinalHide = true;
    this.manageHide = true;

    this.closeCardinal = false;
    this.closeManagement = false;

    this.isHiddenCard = true;
    this.isHiddenMan = true;
    this.categoryID = '131';
    this.http
      .get(
        this.apiUrl +
          'posts/?categories=' +
          this.categoryID +
          '&_embed=1&orderby=date&order=asc'
      )
      .subscribe((data: any) => {
        console.log(data);
        this.posts = data;
      });

    this.category2ID = '132';
    this.http
      .get(
        this.apiUrl +
          'posts/?categories=' +
          this.category2ID +
          '&_embed=1&orderby=date&order=asc'
      )
      .subscribe((data: any) => {
        console.log(data);
        this.postsTwo = data;
      });
  }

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
  
  async viewPdf(pdf: any) {
    console.log(pdf);
    const pdfDoc = encodeURIComponent(pdf.guid);
    await Browser.open({ url: 'https://docs.google.com/viewer?url=' + pdfDoc });
  }
}