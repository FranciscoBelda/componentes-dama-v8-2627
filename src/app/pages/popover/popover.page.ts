import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonBackButton, IonButton,
  IonButtons,
  IonContent, IonFooter,
  IonHeader, IonIcon, IonLabel,
  IonMenuToggle, IonPopover,
  IonTitle,
  IonToolbar, PopoverController
} from '@ionic/angular';
import {PopoverDataPage} from "../popover-data/popover-data.page";
import {addIcons} from "ionicons";
import {personAddOutline} from "ionicons/icons";

@Component({
  selector: 'app-popover',
  templateUrl: './popover.page.html',
  styleUrls: ['./popover.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonBackButton, IonButtons, IonMenuToggle, IonButton, IonIcon, IonPopover, IonLabel, IonFooter]
})
export class PopoverPage implements OnInit {
  private readonly PopoverCtrl: PopoverController = inject(PopoverController);
  message = signal<string>('');

  constructor() {
    addIcons({personAddOutline})
  }

  ngOnInit() {
  }

  async mostrarPopover(event: PointerEvent) {
    const popover = await this.PopoverCtrl.create({
      component: PopoverDataPage,
      event
    });
    await popover.present();

    const result = await popover.onDidDismiss();
    if (result.data) {
      this.message.set('El elemento seleccionado es el '+ result.data.index);
    }
  }
}
