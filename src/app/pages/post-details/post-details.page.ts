import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-post-details',
  templateUrl: './post-details.page.html',
  styleUrls: ['./post-details.page.scss'],
  standalone: false,
})
export class PostDetailsPage implements OnInit {
  postID: any;
  post: any;
  favourite: any;
  url = environment.url;
  apiUrl = environment.apiUrl;
  constructor(
    private activatedRoute: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private storage: Storage,
    private toastController: ToastController
  ) {

   }

  ngOnInit() {
  }

  getPostDetails() {
    this.postID = this.activatedRoute.snapshot.paramMap.get('postID');
    console.log(this.postID);
    this.http.get(this.apiUrl + 'posts/' + this.postID +'/?_embed=1').subscribe((postData: any) => {
      console.log(postData);
      this.post = postData;
    });
  }

  ionViewWillEnter(){
   this.getPostDetails();
  }

  addToFavourites(post: any) {
    this.storage.get('UserProfile').then((user: any) => {
      this.favourite = {
        postID: post.data.id,
        userID: user.ID
      };
      console.log(post.data.id);
      this.http.post(this.url + 'services/add-favourites.php', this.favourite).subscribe((data: any) => {
        console.log(data);
        if (data.status === 'success') {
          this.systemConfirmation('Post has been successfully added to favourites!');
        } else {
          this.systemConfirmation('Post is already in the favourites!');
        }
      });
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
