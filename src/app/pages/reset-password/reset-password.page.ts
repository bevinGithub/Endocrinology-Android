import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { environment } from 'src/environments/environment';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
  standalone: false,
})
export class ResetPasswordPage implements OnInit {
  user: any = {};
  email: any;
  url = environment.url;

  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: Storage,
    private toastController: ToastController
  ) {
    this.storage.get('userData').then((val: any) => {
      const email = val[0].user_email;
      this.user.email = email;
    });
  }

  ngOnInit() {
  }

  resetPassword(f: any) {
    console.log(f.value);
    this.http.post(this.url + 'services/reset-password.php', this.user).subscribe((data: any) => {
      console.log(data);
      if (data.status === 'success') {
        this.systemConfirmation('Password has been reset successfully!');
        this.router.navigate(['/menu/profile']);
      } else if (data.status === 'email error') {
        this.systemConfirmation('Email is not on the system!');
      } else {
        this.systemConfirmation('Password has not been reset!');
      }
    });
  }

  async systemConfirmation(text: string) {
    const toast = await this.toastController.create({
      message: text,
      duration: 3000
    });
    toast.present();
  }

}

