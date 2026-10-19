import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import {MenuComponent} from "./components/menu/menu.component";
import {addIcons} from "ionicons";
import {
  albums,
  americanFootball,
  beaker,
  car,
  card,
  ellipsisHorizontalOutline,
  grid, infinite,
  list,
  logoAppleAppstore
} from "ionicons/icons";
import {register} from "swiper/element/bundle";
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent],
})
export class AppComponent {
  constructor() {
    addIcons({card, car, albums, beaker, americanFootball,
      logoAppleAppstore, grid,ellipsisHorizontalOutline,
    list, infinite});
  }
}
