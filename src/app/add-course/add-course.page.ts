import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone : false
})
export class AddCoursePage implements OnInit {
    private toastCtrl = inject(ToastController);
    addForm = new FormGroup(
        {
            'title' : new FormControl('', Validators.required),
            'author' : new FormControl(null, [Validators.required]),
            'logo' : new FormControl(null, [Validators.required]),
            'keywords' : new FormControl([]),
        }
    );
    inputKeywords : string = '';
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
    
  }

  ngOnInit() {}
}
