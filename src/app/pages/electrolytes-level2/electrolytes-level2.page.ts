import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-electrolytes-level2',
  templateUrl: './electrolytes-level2.page.html',
  styleUrls: ['./electrolytes-level2.page.scss'],
  standalone: false,
})
export class ElectrolytesLevel2Page implements OnInit {
  pages: any;
  page: any;
  parentID: any;
  count: any;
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
      this.count = data.length;
      console.log(this.count);
    });
  }

  ngOnInit() {
  }


}
