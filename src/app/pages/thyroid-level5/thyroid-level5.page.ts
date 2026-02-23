import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-thyroid-level5',
  templateUrl: './thyroid-level5.page.html',
  styleUrls: ['./thyroid-level5.page.scss'],
  standalone: false
})
export class ThyroidLevel5Page implements OnInit {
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
