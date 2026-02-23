import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-disclaimer',
  templateUrl: './disclaimer.page.html',
  styleUrls: ['./disclaimer.page.scss'],
  standalone: false,
})
export class DisclaimerPage implements OnInit {
  pageData: any;
  apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {
    this.http
      .get(this.apiUrl + 'pages/24561?_embedded=1')
      .subscribe((data: any) => {
        console.log(data.content.rendered);
        this.pageData = data;
      });
  }
  ngOnInit() {}
}
