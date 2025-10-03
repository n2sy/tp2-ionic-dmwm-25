import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class Photos {
    
    async takePicture() {
        let capturedPHoto = await Camera.getPhoto(
            {
                source : CameraSource.Camera,
                quality : 90,
                resultType : CameraResultType.DataUrl
            }
        );
        return capturedPHoto.dataUrl;
        
    }
    
    async selectionnerPhotos() {
        let selectedPhotos = await Camera.pickImages(
            {
                quality : 90,
                limit : 5
            }
        )
        return selectedPhotos;
        
    }
  
}
