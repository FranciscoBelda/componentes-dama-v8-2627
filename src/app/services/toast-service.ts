import {inject, Service} from '@angular/core';
import {ToastController} from "@ionic/angular";

@Service()
export class ToastService {
  private readonly toastController: ToastController =
    inject(ToastController);

  async mostrarToast(message: string,
                     color: string,
                     duration: number,
                     icon: string,
                     position: 'top' | 'bottom' | 'middle') {
    const toast =
      await this.toastController.create({
      message,
      duration,
      position,
      color,
      icon
    });
    await toast.present();
  }
}
