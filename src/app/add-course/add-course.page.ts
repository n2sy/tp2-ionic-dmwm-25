import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActionSheetController, ToastController } from '@ionic/angular';
import { Photos } from '../services/photos';
import { GestionCourse } from '../services/gestion-course';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone : false
})
export class AddCoursePage implements OnInit {
    private toastCtrl = inject(ToastController);
    private courseSer = inject(GestionCourse);
    private photoSer = inject(Photos);
    private router = inject(Router);
    private actionSheetCtrl = inject(ActionSheetController);
    addForm = new FormGroup(
        {
            'title' : new FormControl('', Validators.required),
            'author' : new FormControl(null, [Validators.required]),
            'logo' : new FormControl(null, [Validators.required]),
            'keywords' : new FormControl([]),
        }
    );
    inputKeywords : string = '';
    temporaryPhotos = [];
  constructor() {}
  
  addKeyword() {
    if(this.inputKeywords == " ") {
        this.presentToast("Mot-clé vide", "dark")
        
    }
    else {
        if(this.Keywords.indexOf(this.inputKeywords) == -1) {
            this.Keywords.push(this.inputKeywords); 
        }
        else {
            this.presentToast("Mot-clé existant", "warning")
        }
        
    }
    this.inputKeywords = '';
    console.log( this.Keywords);
    
  }
  
  deleteKeyword(keywordIndex) {
        this.Keywords.splice(keywordIndex, 1)
  }
  
  get Keywords() {
    return  this.addForm.get("keywords").value;
  }
  get Logo() {
    return  this.addForm.get("logo").value;
  }
  
  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Ajouter une photo',
      buttons: [
        {
          text: 'Prendre une photo',
          icon : 'camera',
          handler : () => {
            this.photoSer.takePicture();
          }
        
        },
        {
          text: 'Choisir depuis la galerie',
          icon : 'image',
          handler : async () => {
            let objPhotos =  await this.photoSer.selectionnerPhotos();
            
            let tab = objPhotos.photos.map(element => element.webPath);
            this.temporaryPhotos = [...tab]
            
          }
        },
       
      ],
    });

    await actionSheet.present();
  }
  
   async presentToast(msg, color) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 1500,
      position: 'bottom',
      color : color,
      
    });

    await toast.present();
  }
  
  submitHandler() {
    console.log(this.addForm.value);
    this.courseSer.addCourse(
        {
            ...this.addForm.value,
            images : [...this.temporaryPhotos]
            
        }
    );
    this.temporaryPhotos = [];
    this.presentToast("Cous ajouté avec succès", "success");
    this.router.navigateByUrl("/")
    
  }
  
  deletePhoto(i) {
    this.temporaryPhotos.splice(i, 1)
  }

  ngOnInit() {}
}
