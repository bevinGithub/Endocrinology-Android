import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-electrolytes-level4',
  templateUrl: './electrolytes-level4.page.html',
  styleUrls: ['./electrolytes-level4.page.scss'],
  standalone: false,
})
export class ElectrolytesLevel4Page implements OnInit {
  pages: any;
  page: any;
  parentID4: any;
  count: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private activateRoute: ActivatedRoute,
  ) {
    this.parentID4 = this.activateRoute.snapshot.paramMap.get('parentID');
    this.http.get(this.apiUrl + 'pages/' + this.parentID4 + '?_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.page = data;
    });

    console.log(this.parentID4);
    this.http.get(this.apiUrl + 'pages/?parent= ' + this.parentID4 +'&_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
      this.count = data.length;
      console.log(this.count);
    });
  }

  ngOnInit() {
  }

}
