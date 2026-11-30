import {Component, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonItem, IonLabel,
  IonList,
  IonRefresher,
  IonRefresherContent, IonSkeletonText, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-refresher-skeleton',
  templateUrl: './refresher-skeleton.page.html',
  styleUrls: ['./refresher-skeleton.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonRefresher, IonRefresherContent, IonList, IonItem, IonSkeletonText, IonLabel, IonThumbnail]
})
export class RefresherSkeletonPage implements OnInit {
  items = signal<any[]>([]);
  skeleton = signal<boolean>(false);

  constructor() { }

  ngOnInit() {
  }

  protected doRefresh(event: any) {
    setTimeout(() => {
      this.items.update(data => [...data, ...Array(10)]);
      this.skeleton.set(true);
      event.target.complete();
    }, 1500);
    this.skeleton.set(false);
  }
}
