import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage-angular';


@Component({
  selector: 'app-landing',
  templateUrl: './landing.page.html',
  styleUrls: ['./landing.page.scss'],
  standalone: false,
})
export class LandingPage implements OnInit {
  user: any;
  constructor(
    private storage: Storage
  ) {
    this.storage.get('UserProfile').then((loggedIn: any) => {
      this.user = loggedIn;
      console.log(this.user);
    });
  }

  ngOnInit() {
  }

}
