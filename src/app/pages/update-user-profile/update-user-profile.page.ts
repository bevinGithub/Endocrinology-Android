import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-update-user-profile',
  templateUrl: './update-user-profile.page.html',
  styleUrls: ['./update-user-profile.page.scss'],
  standalone: false,
})
export class UpdateUserProfilePage implements OnInit {
  user: any = {};
  userID: any;
  result: any;
  url = environment.url;
  data: any;

  consumerKey = environment.consumerKey;
  consumerSecret = environment.consumerSecret;

  constructor(
    private router: Router,
    private http: HttpClient,
    private toastController: ToastController,
    private storage: Storage,
  ) {
    this.user.billing_address = {};
    this.user.shipping_address = {};

    this.storage.get('UserProfile').then((userData: any) => {
      console.log(userData);
      this.http.get(this.url + 'services/get-profile-updated.php?user_email=' + userData.user_email).subscribe((profile: any) => {
        console.log(profile);
        this.user.first_name = profile[1][0];
        this.user.last_name = profile[1][1];
        this.user.user_email = profile[1][2];
        this.user.mobile_number = profile[1][3];
        this.user.user_id = userData.ID;
      });
    });
  }

  ngOnInit() {
  }


  updateProfile() {
    console.log(this.user);
    const customerData = {
      customer: {
      }
    };

    customerData.customer = {
      email: this.user.user_email,
      first_name: this.user.first_name,
      last_name: this.user.last_name,
      billing: {
        first_name: this.user.first_name,
        last_name: this.user.last_name,
        company: '',
        address_1: '',
        address_2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'South Africa',
        email: this.user.user_email,
        phone: this.user.mobile_number
      },
      shipping: {
        first_name: this.user.first_name,
        last_name: this.user.first_name,
        company: '',
        address_1: '',
        address_2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'South Africa'
      }
    };

    // eslint-disable-next-line max-len
    this.http.post(this.url + '/wp-json/wc/v3/customers/' + this.user.user_id + '?consumer_key=' + this.consumerKey + '&consumer_secret=' + this.consumerSecret, customerData.customer).subscribe((data: any) => {
      console.log(data);
      this.result = data;
      if (this.result.role === 'customer') {
        this.confirmMessage('Profile successfully updated!');
        this.router.navigate(['/menu/profile']);
      }
    });
  }

  async confirmMessage(text: string) {
    const toast = await this.toastController.create({
      message: text,
      duration: 4000
    });
    toast.present();
  }

}
