import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { Storage } from '@ionic/storage';
@Component({
  selector: 'app-adrenal',
  templateUrl: './adrenal.page.html',
  styleUrls: ['./adrenal.page.scss'],
  standalone: false
})
export class AdrenalPage implements OnInit {
  pages: any;
  apiUrl = environment.apiUrl;
  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: Storage
  ) {
    this.getPageContent();
  }

  ngOnInit() {
  }

  getPageContent() {
    this.http.get(this.apiUrl + 'pages/?parent=24306&_embedded=1&orderby=date&order=asc').subscribe((data: any) => {
      console.log(data);
      this.pages = data;
    });
  }

  userLogOut() {
    this.storage.clear();
    console.log('User loggedout!');
    this.router.navigate(['/welcome']);
  }

}
