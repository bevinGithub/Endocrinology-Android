import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-thyroid',
  templateUrl: './thyroid.page.html',
  styleUrls: ['./thyroid.page.scss'],
  standalone: false,
})
export class ThyroidPage implements OnInit {
  pages: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.getPageContent();
  }

  ngOnInit() {
  }

  getPageContent() {
    this.http.get(this.apiUrl + 'pages/?parent=24891&_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
    });
  }

}
