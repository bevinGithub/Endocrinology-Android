import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.page.html',
  styleUrls: ['./about-us.page.scss'],
  standalone: false,
})
export class AboutUsPage implements OnInit {
  pageData: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.http.get(this.apiUrl + 'pages/21517?_embedded=1').subscribe((data: any) => {
      console.log(data.content.rendered);
      this.pageData = data;
    });
   }

  ngOnInit() {
  }

}
