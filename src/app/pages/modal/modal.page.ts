import {Component, OnInit, signal, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader, IonInput, IonItem,
  IonItemDivider, IonLabel, IonList, IonListHeader,
  IonModal,
  IonTitle,
  IonToolbar
} from '@ionic/angular';
import {HeaderComponent} from "../../components/header/header.component";

@Component({
  selector: 'app-modal',
  templateUrl: './modal.page.html',
  styleUrls: ['./modal.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonButton, IonModal, IonItemDivider, IonButtons, IonList, IonListHeader, IonLabel, IonItem, IonInput]
})
export class ModalPage implements OnInit {
  @ViewChild(IonModal) modal!: IonModal;
  usuario = {
    nombre: '',
    ciudad: '',
    email: ''
  }
  message = signal('Rellene los campos del formulario!');


  constructor() { }

  ngOnInit() {
  }

  onWillDismiss(event: CustomEvent){
    if (event.detail.role === 'submit'){
      this.message.set('Bienvenido '+this.usuario.nombre);
    }
    if (event.detail.role === 'cancel'){
      this.message.set('Operación cancelada. Rellene los campos del formulario!');
      this.usuario.nombre = '';
      this.usuario.ciudad = '';
      this.usuario.email = '';
    }
  }

  cancel(){
    this.modal.dismiss(null, 'cancel');
  }

  onSubmitTemplate(){
    this.modal.dismiss(this.usuario, 'submit');
  }

}
