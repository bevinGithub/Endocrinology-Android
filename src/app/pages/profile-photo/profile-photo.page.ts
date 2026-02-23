import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { environment } from 'src/environments/environment';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-profile-photo',
  templateUrl: './profile-photo.page.html',
  styleUrls: ['./profile-photo.page.scss'],
  standalone: false,
})
export class ProfilePhotoPage implements OnInit {
  src: any;
  src2: any;
  url = environment.url;
  link: any;
  userEmail: any;
  picture: any;
  state: any;
  loggedUser: any;
  constructor(
    private http: HttpClient,
    private actionSheetController: ActionSheetController,
    private alertController: AlertController,
    private storage: Storage,
    private router: Router
  ) {
    this.storage.get('UserProfile').then(
      (val: any) => {
        console.log(val);
        this.userEmail = val?.user_email;
        console.log('Your User Email is: ' + this.userEmail);
      },
      (err) => {
        console.log(err);
      }
    );
  }

  ngOnInit() {
    this.initStorage();
  }

  async initStorage() {
    return await this.storage.create();
  }

  takePhotos = async () => {
    const image = await Camera.getPhoto({
      quality: 60,
      width: 600,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Prompt,
    });
    this.picture = image.dataUrl;
    const userEmail = this.userEmail;
    const myData = { email: userEmail, image: this.picture };
    console.log(myData);
    this.http
      .post(this.url + 'services/update-user-photo.php', myData) .subscribe({
        next: (data) => {
          console.log("State Data: ", data);
          this.state = data;
          if (this.state?.status === 'success') {
            this.successAlert('Profile photo successfully saved!');
            this.router.navigate(['/menu/profile']);
          }
        },
        error: (err: any) => {
          this.errorAlert(err.message);
        },
      });
  };

  // async openActionSheet() {
  //   const actionSheet = await this.actionSheetController.create({
  //     header: 'Select Upload Options',
  //     buttons: [
  //       {
  //         text: 'Use Camera',
  //         icon: 'camera',
  //         handler: () => {
  //           console.log('Delete clicked');
  //           this.getPicture(this.camera.PictureSourceType.CAMERA);
  //         },
  //       },
  //       {
  //         text: 'Media Library',
  //         icon: 'image',
  //         handler: () => {
  //           console.log('Share clicked');
  //           this.getPicture(this.camera.PictureSourceType.PHOTOLIBRARY);
  //         },
  //       },
  //       {
  //         text: 'Cancel',
  //         icon: 'close',
  //         role: 'cancel',
  //         handler: () => {
  //           console.log('Cancel clicked');
  //         },
  //       },
  //     ],
  //   });
  //   await actionSheet.present();
  // }

  // getPicture(sourceType: PictureSourceType) {
  //   this.camera
  //     .getPicture({
  //       quality: 100,
  //       destinationType: this.camera.DestinationType.DATA_URL,
  //       sourceType: sourceType,
  //       allowEdit: true,
  //       targetWidth: 200,
  //       targetHeight: 200,
  //       saveToPhotoAlbum: false,
  //       correctOrientation: true,
  //     })
  //     .then((imageData) => {
  //       this.src = 'data:image/jpeg;base64,' + imageData;
  //       this.src2 = imageData;

  //       this.link = this.url + 'services/add-profile-photo.php';
  //       const myData = JSON.stringify({
  //         user_email: this.userEmail,
  //         image: this.src,
  //         image2: this.src2,
  //       });
  //       this.http.post(this.link, myData).subscribe(
  //         (data: any) => {
  //           if (data.status === 'success') {
  //             this.successAlert('Profile photo successfully saved!');
  //             this.router.navigate(['/menu/profile']);
  //           }
  //         },
  //         (error) => {
  //           this.errorAlert(error.message);
  //         }
  //       );
  //     });
  // }

  async successAlert(msg: string) {
    const alert = await this.alertController.create({
      header: 'Profile Photo Confirmation',
      message: msg,
      buttons: ['OK'],
    });
    await alert.present();
  }

  async errorAlert(error: string) {
    const alert = await this.alertController.create({
      header: 'Alert',
      message: error,
      buttons: ['OK'],
    });

    await alert.present();
  }
}
