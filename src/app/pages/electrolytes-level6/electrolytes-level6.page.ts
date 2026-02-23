import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-electrolytes-level6',
  templateUrl: './electrolytes-level6.page.html',
  styleUrls: ['./electrolytes-level6.page.scss'],
  standalone: false,
})
export class ElectrolytesLevel6Page implements OnInit {
  pages: any;
  page: any;
  parentID: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private activateRoute: ActivatedRoute,
  ) {
    this.parentID = this.activateRoute.snapshot.paramMap.get('parentID');
    this.http.get(this.apiUrl + 'pages/' + this.parentID + '?_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.page = data;
    });

    console.log(this.parentID);
    this.http.get(this.apiUrl + 'pages/?parent= ' + this.parentID +'&_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
    });
  }

  ngOnInit() {
  }

}
