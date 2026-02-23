import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-electrolytes-level3',
  templateUrl: './electrolytes-level3.page.html',
  styleUrls: ['./electrolytes-level3.page.scss'],
  standalone: false,
})
export class ElectrolytesLevel3Page implements OnInit {
  pages: any;
  page: any;
  parentID2: any;
  count: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private activateRoute: ActivatedRoute,
  ) {
    this.parentID2 = this.activateRoute.snapshot.paramMap.get('parentID');
    console.log('parent level 2: ' + this.parentID2);
    this.http.get(this.apiUrl + 'pages/' + this.parentID2 + '?_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.page = data;
    });

    console.log(this.parentID2);
    this.http.get(this.apiUrl + 'pages/?parent= ' + this.parentID2 +'&_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
      this.count = data.length;
      console.log(this.count);
    });
  }

  ngOnInit() {
  }
}
