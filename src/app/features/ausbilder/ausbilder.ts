import { Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Abteilung } from '../abteilung/abteilung';
import { Footer } from '../../layout/footer/footer';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ausbilder',
  imports: [Header, Footer, FormsModule],
  templateUrl: './ausbilder.html',
  styleUrl: './ausbilder.css',
})
export class Ausbilder {
  showFormPopup = false;

  // Form Daten
  formData = {
    vorname: '',
    nachname: '',
    bereich: ''
  };

  openFormPopup() {
    this.showFormPopup = true;
  }

  closeFormPopup() {
    this.showFormPopup = false;
  }

  submitForm() {
    console.log('Form gesendet:', this.formData);
    this.closeFormPopup();
    // Hier könntest du die Daten weiterverarbeiten, z.B. an Backend senden
  }
}
