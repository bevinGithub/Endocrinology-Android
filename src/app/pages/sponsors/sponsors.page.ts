import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-sponsors',
  templateUrl: './sponsors.page.html',
  styleUrls: ['./sponsors.page.scss'],
  standalone: false,
})
export class SponsorsPage implements OnInit {
  posts: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient
  ) {

    this.http.get(this.apiUrl + 'posts/?categories=339&_embed=1&orderby=id&order=asc').subscribe((res: any) => {
      console.log(res);
      this.posts = res;
    });
  }

  ngOnInit() {
  }

}
