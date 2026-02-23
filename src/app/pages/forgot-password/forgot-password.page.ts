import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastController, MenuController, LoadingController } from '@ionic/angular';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: false,
})
export class ForgotPasswordPage implements OnInit {
  url = environment.url;
  user: any = {};
  result: any;

  constructor(
    public http: HttpClient,
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {

   }

  ngOnInit() {
  }

  async forgotPassword() {
    console.log(this.user);
    const loading = await this.loadingController.create({
      message: 'Please wait...',
    });
    loading.present();

    this.http.post(this.url + 'services/forgot-pass.php', this.user).subscribe(val => {
      console.log(val);
      this.result = val;
      if (this.result.status === 'success') {
        loading.dismiss();
        this.systemConfirmation('Password has been reset successfully!');
        this.router.navigate(['/entry/signin']);
      } else {
        loading.dismiss();
        this.systemConfirmation('Password could not be generated!');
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
