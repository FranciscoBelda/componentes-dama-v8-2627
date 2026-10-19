import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonFab, IonFabButton, IonFabList,
  IonFooter,
  IonHeader, IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";
import {addIcons} from "ionicons";
import {
  add,
  logoFacebook,
  logoGithub,
  logoGoogle,
  logoInstagram,
  logoTiktok,
  logoXbox,
  logoYoutube
} from "ionicons/icons";

@Component({
  selector: 'app-fab',
  templateUrl: './fab.page.html',
  styleUrls: ['./fab.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonList, IonItem, IonLabel, IonFooter, IonFab, IonFabButton, IonIcon, IonFabList]
})
export class FabPage implements OnInit {
  data = Array(100);

  constructor() {
    addIcons({add, logoFacebook, logoXbox, logoYoutube, logoGoogle, logoInstagram, logoGithub, logoTiktok})
  }

  ngOnInit() {
  }

}
