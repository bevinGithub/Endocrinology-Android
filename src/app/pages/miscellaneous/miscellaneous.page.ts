import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-miscellaneous',
  templateUrl: './miscellaneous.page.html',
  styleUrls: ['./miscellaneous.page.scss'],
  standalone: false,
})
export class MiscellaneousPage implements OnInit {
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
    this.http.get(this.apiUrl + 'pages/?parent=24584&_embedded=1&per_page=20&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
    });
  }

}
