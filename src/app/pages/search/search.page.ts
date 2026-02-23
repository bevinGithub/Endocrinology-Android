import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage implements OnInit {
  catID: any;
  subCategories: any;
  catName: any;
  listing: any = {};
  posts: any;
  apiUrl = environment.apiUrl;
  url = environment.url;
  link: any;

  categories: any;
  location: any;
  locations: any;
  search: any = {};
  categoryID: any;
  searchTerm: any;
  searchLink: any;

  constructor(
    private menuController: MenuController,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {}

  submitSearch(f: any) {
    console.log(f.value);
    if (f.value.search_term !== undefined) {
      this.searchTerm = f.value.search_term;
    } else {
      this.searchTerm = '';
    }
    if (f.value.category_id !== undefined) {
      this.categoryID = f.value.category_id;
    } else {
      this.categoryID = '';
    }
    if (f.value.search_term !== undefined) {
      this.searchLink = this.apiUrl + 'posts?search=' + this.searchTerm;
      console.log(this.searchLink + '&_embed=1&per_page=90');
      this.http
        .get(this.searchLink + '&_embed=1&per_page=90')
        .subscribe((val: any) => {
          console.log(val);
          this.subCategories = val;
        });
    } else {
      this.searchLink = this.apiUrl + 'posts';
      console.log(this.searchLink + '/?_embed=1&per_page=90');
      this.http
        .get(this.searchLink + '/?_embed=1&per_page=90')
        .subscribe((val: any) => {
          console.log(val);
          this.subCategories = val;
        });
    }
  }
}
