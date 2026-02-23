import { Component, OnInit } from '@angular/core';
import { MenuController, Platform } from '@ionic/angular';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage implements OnInit {
  pages =  [
    {
      title: 'Home',
      url: 'user-home'
    },
    {
      title: 'Pituitary',
      url: 'pituitary'
    },
    {
      title: 'Parathyroid',
      url: 'parathyroid'
    },
    {
      title: 'Thyroid',
      url: 'thyroid',
    },
    {
      title: 'Diabetes',
      url: 'diabetes',
    },
    {
      title: 'Adrenal',
      url: 'adrenal',
    },
    {
      title: 'Bone',
      url: 'bone',
    },
    {
      title: 'Electrolytes',
      url: 'electrolytes',
    },
    {
      title: 'Miscellaneous',
      url: 'miscellaneous',
    },
    {
      title: 'Flow Diagrams',
      url: 'flow-diagrams',
    },
    {
      title: 'Favourites',
      url: 'favourites',
    },
    {
      title: 'Sponsors',
      url: 'sponsors',
    },
    {
      title: 'Profile',
      url: 'profile',
    },
    {
      title: 'Disclaimer',
      url: 'disclaimer',
    },
    {
      title: 'Search',
      url: 'search',
    },
  ];

  user: any;
  url = environment.url;
  imgUrl: any;
  isNotifications: any;
  userID: any;
  response: any;
  firstname: any;
  lastname: any;
  image: any;
  userProfile: any;
  constructor(
    private menuController: MenuController,
    private router: Router, private storage: Storage,
    public platform: Platform,
    private http: HttpClient,
  ) {
    this.userData();
    this.imgUrl = this.url;
    console.log(this.imgUrl);
    console.log(this.pages);
  }

  ngOnInit() {
    this.menuController.enable(true);
  }


  userData() {
    this.storage.get('UserProfile').then((user: any) => {
      console.log(user);
      this.userID = user.ID;
      this.user = user;
      this.http.get(this.url + 'services/get-profile.php?user_email=' + user.user_email).subscribe((profile: any) => {
        console.log(profile);
        this.userProfile = profile;
        this.image = this.userProfile[0]?.profile_photo;
        console.log(this.image);
        this.storage.set('userData', profile);
        this.firstname = profile[1][1].meta_value;
        this.lastname = profile[1][2].meta_value;
        this.user.mobile_number = profile[1][18].meta_value;
      });

    });
  }

  ionViewDidEnter() {
    this.userData();
   }

  loadPage(url: any) {
    console.log(url);
    this.router.navigate(['/menu/' + url.page]);
  }

  logOut() {
    this.storage.clear();
    console.log('User logged out!');
    this.router.navigate(['/welcome']);
  }
}
