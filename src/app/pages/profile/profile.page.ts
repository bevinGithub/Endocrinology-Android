import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {
  user: any;
  profile: any = {};
  userInfo: any;
  totalItems: any;
  url = environment.url;

  constructor(
    private router: Router,
    private storage: Storage,
    private http: HttpClient,
    private toastController: ToastController
  ) {
    this.storage.get('userData').then((val: any) => {
      const email = val[0].user_email;
      this.http.get(this.url + 'services/user-profile.php?user_email=' + email).subscribe((data: any) => {
        console.log(data.profile[1]);
        this.userInfo = data;
        this.profile.user_email = data.profile[1];
      });
    });
   }

  ngOnInit() {
  }

  getUserProfile() {
    this.storage.get('userData').then((val: any) => {
      console.log('Profile');
      console.log(val);
      const email = val[0].user_email;
      console.log(email);
      this.http.get(this.url + 'services/user-profile.php?user_email=' + email).subscribe((data: any) => {
        console.log(data);
        this.userInfo = data;
        this.profile.user_email = data.profile[2];
      });
    });
  }

  ionViewWillEnter(){
    this.getUserProfile();
  }
}
