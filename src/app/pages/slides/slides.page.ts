import {Component, CUSTOM_ELEMENTS_SCHEMA, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-slides',
  templateUrl: './slides.page.html',
  styleUrls: ['./slides.page.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class SlidesPage implements OnInit {
  slides: {titulo: string; desc: string; img: string}[]=[
    {
      titulo: 'Comparte fotos',
      desc: 'Mira y comparte tus increibles fotos desde todo el mundo',
      img: 'assets/images/placeholder.png'
    },
    {
      titulo: 'Escucha tu música',
      desc: 'Toda tu música favorita a tu disposición',
      img: 'assets/images/music.png'
    },
    {
      titulo: 'Nunca olvides nada',
      desc: 'El mejor calendario del mundo a tu alcance',
      img: 'assets/images/calendar.png'
    },
    {
      titulo: 'Tu ubicación',
      desc: 'Siempre sabrás donde estás',
      img: 'assets/images/placeholder.png'
    }
  ];



  constructor() { }

  ngOnInit() {
  }

}
