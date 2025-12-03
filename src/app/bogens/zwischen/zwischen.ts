import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-zwischen',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './zwischen.html',
  styleUrl: './zwischen.css',
})
export class Zwischen {

  constructor(
    private auth: AuthService,
    private router: Router,
    private http: HttpClient
  ) {
    this.setUserInfo();
    this.prepareQuestions();
  }

  // --------------------------------------------
  // LOAD USER INFO
  // --------------------------------------------

  setUserInfo() {
    const user = this.auth.getCurrentUser();
    if (!user) return;

    this.form.info.azubiName = `${user.vorname} ${user.nachname}`;
    this.form.info.beruf = user.beruf ?? 'Ausbildung';
    this.form.info.bereich = user.bereich ?? '';

    const heute = new Date();
    const inSechsMonaten = new Date();
    inSechsMonaten.setMonth(heute.getMonth() + 6);

    this.form.info.zeitraum =
      `${heute.toLocaleDateString()} - ${inSechsMonaten.toLocaleDateString()}`;
  }

  // --------------------------------------------
  // ADD IDs TO QUESTIONS
  // --------------------------------------------

  prepareQuestions() {
    this.data.blocks.forEach((block, blockIndex) => {
      block.questions.forEach((q, questionIndex) => {
        q.id = `${blockIndex}-${questionIndex}`;
      });
    });
  }

  // --------------------------------------------
  // RELEASE (SEND TO BACKEND)
  // --------------------------------------------

  release() {
    const user = this.auth.getCurrentUser();
    const azubiId = user?.nickname ?? null;
    const abteilungsleiterId = user?.abteilungsleiter ?? null;

    // Neue Bewertungs-Struktur
    const bewertungen: any = {};

    this.data.blocks.forEach(block => {
      block.questions.forEach(q => {
        const azubiAntwort = this.form.azubi.answers[q.text] ?? null;
        bewertungen[q.text] = [azubiAntwort, null];  // Leader = null
      });
    });

    const payload = {
      azubiId,
      abteilungsleiterId,
      zeitraum: this.form.info.zeitraum,
      bereich: this.form.info.bereich,

      bewertungen,

      kommentar: this.form.kommentar,
      status: "released",
    };

    console.log("SEND PAYLOAD:", payload);

    this.http.post("http://localhost:3000/beurteilung/save", payload).subscribe({
      next: (res: any) => {
        console.log("Gespeichert!", res);
        this.router.navigate(['/azubi']);
      },
      error: (err) => console.error("Fehler:", err),
    });
  }

  // --------------------------------------------
  // FORM + QUESTIONS
  // --------------------------------------------

  data = {
    blocks: [
      {
        title: 'Soziales Verhalten',
        questions: [
          { id: '', text: 'Zuverlässigkeit', definition: 'Ist pünktlich und hält...' },
          { id: '', text: 'Teamfähigkeit', definition: 'Verhält sich kooperativ...' },
          { id: '', text: 'Verantwortungsbewusstsein', definition: 'Nimmt Verantwortung an...' },
        ],
      },
      {
        title: 'Entwicklungsbereitschaft',
        questions: [
          { id: '', text: 'Motivation', definition: 'Zeigt Interesse...' },
          { id: '', text: 'Kritikfähigkeit', definition: 'Gibt Feedback...' },
          { id: '', text: 'Lernfähigkeit', definition: 'Erfasst schnell neue Aufgaben...' },
        ],
      },
      {
        title: 'Berufliche Kompetenz',
        questions: [
          { id: '', text: 'Kommunikationsfähigkeit', definition: 'Übermittelt klare Botschaften...' },
          { id: '', text: 'Organisationsgeschick', definition: 'Strukturiert Arbeitsabläufe...' },
          { id: '', text: 'Ordnung und Sauberkeit', definition: 'Hält Ordnung...' },
          { id: '', text: 'Arbeitsqualität', definition: 'Liefert gute Ergebnisse...' },
          { id: '', text: 'Problemlösungsfähigkeit', definition: 'Erkennt Probleme...' },
        ],
      },
    ],
  };

  answerOptions = [
    'Anforderungen selten erfüllt',
    'Anforderungen teilweise erfüllt',
    'Anforderungen stets erfüllt',
    'Anforderungen teilweise übertroffen',
    'Anforderungen stets übertroffen',
    'Kompetenz nicht beurteilbar',
  ];

  form: any = {
    info: {
      azubiName: '',
      beruf: '',
      zeitraum: '',
      bereich: '',
    },
    azubi: {
      answers: {},
    },
    kommentar: '',
  };

}
