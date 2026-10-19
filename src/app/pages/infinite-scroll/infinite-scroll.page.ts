import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonList,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-infinite-scroll',
  templateUrl: './infinite-scroll.page.html',
  styleUrls: ['./infinite-scroll.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonList, IonItem, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class InfiniteScrollPage implements OnInit {
  data = Array(100);
  dataShow: any[] = [];

  constructor() { }

  ngOnInit() {
    this.dataShow = this.data.splice(0, 30);
  }

  loadMore(event: any) {
    console.log(this.data.length);
    setTimeout(() => {
      event.target.complete();
    },2000);
      if (this.data.length <= 10){
        console.log('Finales: ', this.data.length);
        this.dataShow.push(...this.data.splice(0, this.data.length));
        console.log('Finales Data After: ', this.data.length);
        console.log('Finales DataShow After: ', this.dataShow.length);
        event.target.disabled = true;
      }else {
        this.dataShow.push(...this.data.splice(0, 10));
      }
    console.log(this.dataShow.length);
  }
}
