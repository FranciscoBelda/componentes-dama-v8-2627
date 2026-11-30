import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonItem, IonList, IonTitle, IonToolbar, PopoverController} from '@ionic/angular';

@Component({
  selector: 'app-popover-data',
  templateUrl: './popover-data.page.html',
  styleUrls: ['./popover-data.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem]
})
export class PopoverDataPage implements OnInit {
  private readonly popoverCtrl: PopoverController = inject(PopoverController);
  items = signal<any[]>(Array(40));

  constructor() { }

  ngOnInit() {
  }

  protected readonly onclick = onclick;

  protected onClick(index: number) {
    this.popoverCtrl.dismiss({index: index});
  }
}
