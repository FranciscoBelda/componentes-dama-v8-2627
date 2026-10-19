import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {
  IonContent,
  IonHeader, IonIcon, IonItem, IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonTitle,
  IonToolbar
} from "@ionic/angular";
import {RouterLink} from "@angular/router";
import {DataService} from "../../services/data-service";
import {Componente} from "../../common/interfaces";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [
    IonMenu,
    IonHeader,
    IonContent,
    IonToolbar,
    IonTitle,
    IonList,
    IonListHeader,
    RouterLink,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel
  ],
})
export class MenuComponent  implements OnInit {
  private readonly dataService: DataService = inject(DataService);
  componentes: WritableSignal<Componente[]> = signal<Componente[]>([]);

  constructor() { }

  ngOnInit() {
    this.loadComponentes();
  }

  private loadComponentes() {
    this.dataService.getComponentes().subscribe(
      {
        next: value => {
          this.componentes.set(value);
        },
        error: error => {
          console.error(error);
        },
        complete: () => {
          console.log('Componentes cargados!')
        }
      }
    )
  }
}
