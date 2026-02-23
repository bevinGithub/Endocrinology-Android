/* eslint-disable max-len */
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-entry',
  templateUrl: './entry.page.html',
  styleUrls: ['./entry.page.scss'],
  standalone: false,
})
export class EntryPage implements OnInit {
  activeTab: any;
  userSignUp: any = {};
  userSignIn: any = {};
  signinStatus: any;
  signupStatus: any;
  url = environment.url;
  password: any;
  confirmPassword: any;
  res: any;
  tabClicked: any;
  public type = 'password';
  public showPass = false;
  userData: any;
  returnedVal: any;
  postData: any;
  profileInfo: any;
  authUrl = environment.authUrl;

  user: any = {};
  firstname: any;
  lastname: any;
  mobileNumber: any;
  confirmPassw: any;
  isTerms: any;
  isPromotions: any;
  profile: any;
  action: any;
  apiUrl = environment.apiUrl;
  emailMessage: any;
  consumerKey = environment.consumerKey;
  consumerSecret = environment.consumerSecret;
  postedLoginData: any;

  constructor(
    private router: Router,
    private storage: Storage,
    private http: HttpClient,
    private loadingController: LoadingController,
    private activatedRouter: ActivatedRoute,
    private toastController: ToastController,
  ) {
    this.tabClicked = this.activatedRouter.snapshot.paramMap.get('tab');
    console.log(this.tabClicked);
    this.activeTab = this.tabClicked;
   }

  ngOnInit() {
    this.initStorage();
  }

  async initStorage() {
    return await this.storage.create();
  }

  signupUser() {
    console.log(this.userSignUp);
    const nameData = this.userSignUp.fullname.split(' ');
    console.log(nameData);
    this.firstname = nameData[0];
    this.lastname = nameData[1];

    const customerData = {
      customer: {
      }
    };

    customerData.customer = {
      email: this.userSignUp.email.trim(),
      first_name: this.firstname,
      last_name: this.lastname,
      username: this.firstname + this.lastname,
      password: this.userSignUp.password,

      billing: {
        first_name: this.firstname,
        last_name: this.lastname,
        company: '',
        address_1: '',
        address_2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'South Africa',
        email: this.userSignUp.email.trim(),
        phone: this.userSignUp.mobile_number
      },
      shipping: {
        first_name: this.firstname,
        last_name: this.lastname,
        company: '',
        address_1: '',
        address_2: '',
        city: '',
        state: '',
        postcode: '',
        country: 'South Africa'
      }
    };
    console.log(customerData.customer);
    // tslint:disable-next-line:max-line-length
    this.http.post(this.url + 'wp-json/wc/v3/customers?consumer_key=' + this.consumerKey + '&consumer_secret=' + this.consumerSecret, customerData.customer)
    .subscribe((data: any) => {
      console.log(data);
      this.profile = data;
      if (this.profile.role === 'customer') {
        this.postData = {
          first_name: this.profile.first_name,
          last_name: this.profile.last_name,
          user_email: this.profile.email,
          mobile_number: this.profile.billing.phone,
          id: this.profile.id,
          isNotification: this.userSignUp.isNotifications,
          terms: this.userSignUp.terms
        };
        this.http.post(this.url + 'services/activation-user.php', this.postData).subscribe((response) => {
          this.action = response;
          if (this.action.status === 'success') {
            this.router.navigate(['/activate-account']);
            this.systemMessage('Registration was successful please check your email for activation code');
          }
        });
      } else {
        console.log(this.profile.message);
        this.systemMessage(this.profile.message);
      }
    });

  }

  checkEmail() {
    // eslint-disable-next-line max-len
    const reg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!reg.test(this.user.email)) {
      this.emailMessage('Please provide a valid email address!');
    } else {
      console.log('Email is valid');
    }
  }


  loginUser() {
    console.log(this.userSignIn);
    // email: this.userSignUp.email.trim(),
    this.postedLoginData = {
      user_email: this.userSignIn.user_email.trim(),
      password: this.userSignIn.password.trim(),
    };
    console.log(this.postedLoginData);
    this.http.post(this.url + 'services/process-user-login.php', this.postedLoginData).subscribe((data) => {
      console.log(data);
      this.userData = data;
      if (this.userData.username !== 'empty') {
        this.presentLoading();
        this.postData = {
          username: this.userData.user_email, password: this.userData.password
        };
        console.log('Posted data');
        console.log(this.postData);
        this.http.post(this.authUrl, this.postData).subscribe((response: any) => {
          this.returnedVal = response;
          console.log(this.returnedVal.token);
          if (this.returnedVal.token !== '') {
            this.storage.set('userData', this.returnedVal);
            console.log(this.url + 'services/get-data.php?user_email=' + this.returnedVal.user_email);
            this.http.get(this.url + 'services/get-data.php?user_email=' + this.returnedVal.user_email).subscribe(profile => {
              console.log(profile);
              this.profileInfo = profile;
              this.storage.set('UserProfile', this.profileInfo);
            });

            this.router.navigate(['/menu/user-home']);
            this.systemMessage('User successfully logged in!');
          } else {
            this.systemMessage('Please provide the correct details!');
          }
        }, (err) => {
          console.log(err.error);
          this.systemMessage('The password you entered is incorrect!');
        });
      } else {
        this.systemMessage('Please provide the correct details!');
      }
    });
  }

  showPasswordText() {
    this.showPass = !this.showPass;
    if (this.showPass) {
      this.type = 'text';
    } else {
      this.type = 'password';
    }
  }

  checkPassword() {
    this.password = this.userSignUp.password;
    this.confirmPassword = this.userSignUp.confirm_password;
    if (this.password === this.confirmPassword) {
      console.log('Password do match');
    } else {
      console.log('Error on password');
      this.systemMessage('Passwords do not match!');
    }
  }

  async systemMessage(msg: string) {
    const toast = await this.toastController.create({
      message: msg,
      duration: 3000
    });
    toast.present();
  }

  async presentLoading() {
    const loading = await this.loadingController.create({
      message: 'Please wait...',
      duration: 2000
    });
    await loading.present();
    const { role, data } = await loading.onDidDismiss();
    console.log('Loading dismissed!');
  }

}
