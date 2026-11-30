import {Component, ElementRef, OnInit, signal, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAccordion,
  IonAccordionGroup, IonCard, IonCardContent, IonCardTitle, IonCol,
  IonContent, IonGrid,
  IonHeader,
  IonItem,
  IonLabel, IonRow,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";
import {addIcons} from "ionicons";
import {caretDownCircle} from "ionicons/icons";

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.page.html',
  styleUrls: ['./accordion.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonCard, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol]
})
export class AccordionPage implements OnInit {
  @ViewChild('listenerOut') listenerOut!: ElementRef;
  accordions = ['first','second','third'];
  protected readonly option = signal<string>('');

  constructor() {
    addIcons({caretDownCircle})
  }

  ngOnInit() {
  }

  protected accordionClick(event: any) {
    console.log(event);

    const cerrados = this.accordions.filter(data => data !== event.detail.value)

    const nativeElement = this.listenerOut.nativeElement;

    nativeElement.innerText =
      `${event.detail.value} está abierto.
      Elementos cerrados: ${cerrados.join(', ')}`;`
    `;

  }

  protected optionSelected(event: any) {
    this.option.set(event.detail.value);
  }
}
