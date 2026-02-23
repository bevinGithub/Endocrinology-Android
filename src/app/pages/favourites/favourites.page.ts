import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',
  styleUrls: ['./favourites.page.scss'],
  standalone: false,
})
export class FavouritesPage implements OnInit {
  favourites: any;
  url = environment.url;
  apiUrl = environment.apiUrl;
  favListings: any;
  resultList: any;
  countFav: any;
  rFavs: any;
  favouriteData: any;

  constructor(
    private router: Router,
    private storage: Storage,
    private http: HttpClient,
    private toastController: ToastController
  ) {
    this.storage.get('UserProfile').then((user: any) => {
      console.log(user);
      this.favourites = {
        userID: user.ID
      };
      console.log(this.favourites);
      this.getFavouritesList(this.favourites);
    });
   }

  ngOnInit() {
  }

  ionViewDidEnter(){
    this.storage.get('UserProfile').then((user: any) => {
      this.favourites = {
        userID: user.ID
      };
      this.getFavouritesList(this.favourites);
    });
  }

  ionViewWillEnter() {
    this.storage.get('UserProfile').then((user: any) => {
      this.favourites = {
        userID: user.ID
      };
      this.getFavouritesList(this.favourites);
    });
  }

  getFavouritesList(param: any) {
    this.storage.get('UserProfile').then((user: any) => {
      this.favouriteData = {
        userID: user.ID
      };
      console.log(this.favourites);
      this.http.post(this.url + 'services/get-favourites.php', this.favouriteData).subscribe((data: any) => {
        console.log(data);
        if (data !== null) {

          console.log(this.apiUrl + 'posts/?_embed=1&include=' + data);

          this.http.get(this.apiUrl + 'posts/?_embed=1&include=' + data).subscribe((valFavs) => {
            console.log(valFavs);
            this.favListings = valFavs;
            this.countFav = this.favListings.length;
            console.log('Fav number' + this.countFav);
            if (this.countFav > 0) {
              this.resultList = 'Not Empty';
              console.log(this.resultList);
            } else {
              this.resultList = 'Empty';
            }
          });
        } else {
          this.resultList = 'Empty';
          console.log(this.resultList);
          this.favourites = {
            userID: user.ID
          };
          this.http.post(this.url + 'services/get-favourites.php', this.favourites).subscribe((dataRes: any) => {
            console.log(dataRes);
            this.favListings = dataRes;
          });
        }
      });
    });
  }

  removeFavourites(id: any) {
    this.storage.get('UserProfile').then((user) => {
      this.favourites = {
        userID: user.ID,
        postID: id.favID
      };
      console.log(this.favourites);
      this.http.post(this.url + 'services/remove-favourite.php', this.favourites).subscribe((data: any) => {
        console.log(data);
        if (data.status === 'success') {
          this.favourites = {
            userID: user.ID,
            postID: id.favID
          };
          this.getFavouritesList(this.favourites);
          this.systemAlert('Favourite post successfully removed!');
        } else {
          this.systemAlert('Favourite post could not be removed!');
        }
      });

    });
  }

  async systemAlert(text: string) {
    const toast = await this.toastController.create({
      message: text,
      duration: 3000
    });
    toast.present();
  }

}
