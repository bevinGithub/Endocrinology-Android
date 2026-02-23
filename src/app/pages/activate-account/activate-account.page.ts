import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-activate-account',
  templateUrl: './activate-account.page.html',
  styleUrls: ['./activate-account.page.scss'],
  standalone: false,
})
export class ActivateAccountPage implements OnInit {
  activation: any = {};
  url = environment.url;
  state: any;

  constructor(
    private router: Router, private http: HttpClient, public toastController: ToastController,
  ) { }

  ngOnInit() {
  }

  activateAccount(f: any) {
    console.log(f.value);
    this.activation = f.value;
    this.http.post(this.url + 'services/process-activation.php', this.activation).subscribe((data) => {
      console.log(data);
      this.state = data;
      console.log(this.state.status);
      if (this.state.status === 'success') {
        this.confirmationMessage('User account has successfully been activated!');
        this.router.navigate(['/entry/signin']);
      } else {
        this.confirmationMessage('Invalid activation code, please check code in your email!');
      }

    });
  }

  async confirmationMessage(text: string) {
    const toast = await this.toastController.create({
      message: text,
      duration: 4000
    });
    toast.present();
  }

}
