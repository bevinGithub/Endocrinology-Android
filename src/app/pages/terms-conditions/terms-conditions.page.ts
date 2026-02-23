import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-terms-conditions',
  templateUrl: './terms-conditions.page.html',
  styleUrls: ['./terms-conditions.page.scss'],
  standalone: false,
})
export class TermsConditionsPage implements OnInit {
  pageData: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.http.get(this.apiUrl + 'pages/24569?_embedded=1').subscribe((data: any) => {
      console.log(data.content.rendered);
      this.pageData = data;
    });
   }

  ngOnInit() {
  }
}
