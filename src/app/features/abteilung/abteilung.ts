import { Component } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../auth/auth.service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-abteilung',
  standalone: true,
  imports: [Header, Footer, FormsModule, CommonModule],
  templateUrl: './abteilung.html',
  styleUrls: ['./abteilung.css'],
})
export class Abteilung {
  assigned: any[] = [];
  selected: any = null;

  leaderKommentar = '';
  leaderAnswers: Record<string, [string | null, string | null]> = {};

  readonly answerOptions = [
    'Anforderungen selten erfüllt',
    'Anforderungen teilweise erfüllt',
    'Anforderungen stets erfüllt',
    'Anforderungen teilweise übertroffen',
    'Anforderungen stets übertroffen',
    'Kompetenz nicht beurteilbar',
  ];

  constructor(private http: HttpClient, private auth: AuthService) {
    this.loadAssigned();
  }

  loadAssigned() {
    const user = this.auth.getCurrentUser();
    const dept = user?.bereich ?? 'IT-Abteilung';

    this.http.get<any>('http://localhost:3000/beurteilung').subscribe({
      next: (list) => {
        let arr: any[] = [];
        if (Array.isArray(list)) arr = list;
        else if (Array.isArray(list?.beurteilungen)) arr = list.beurteilungen;
        else if (list && typeof list === 'object') arr = Object.values(list);

        this.assigned = arr.filter(
          (b) => b.bereich === dept && b.status === 'released'
        );
      },
      error: (err) => console.error(err),
    });
  }

openDetail(b: any) {
  this.selected = b;
  this.leaderAnswers = {};

  Object.entries(b.bewertungen ?? {}).forEach(([key, value]: any) => {
    const arr = Array.isArray(value) ? value : [value, null];

    // null ersetzen → "" (für Dropdown)
    if (arr[1] === null) arr[1] = "";

    this.leaderAnswers[key] = arr as [string | null, string | null];
  });

  this.leaderKommentar = b.kommentar ?? '';
}


  closeDetail() {
    this.selected = null;
    this.leaderAnswers = {};
    this.leaderKommentar = '';
  }

saveLeader() {
  if (!this.selected || !this.allQuestionsAnswered()) return;

  const leaderId = this.auth.getCurrentUser()?.id ?? null;

  const leaderAnswers: Record<string, string> = {};
  Object.entries(this.leaderAnswers).forEach(([key, value]) => {
    leaderAnswers[key] = value[1] ?? ""; // null → ""
  });

  const payload = {
    leaderAnswers,
    leaderKommentar: this.leaderKommentar,
    leaderId
  };

  this.http
    .put(`http://localhost:3000/beurteilung/${this.selected.id}/leader`, payload)
    .subscribe({
      next: () => {
        this.loadAssigned();
        this.closeDetail();
      },
      error: (err) => console.error(err),
    });
}

  getBewertungenArray() {
    if (!this.leaderAnswers) return [];
    return Object.entries(this.leaderAnswers).map(([key, value]) => ({
      key,
      value,
    }));
  }

  allQuestionsAnswered(): boolean {
    return Object.values(this.leaderAnswers).every((arr) => arr[1] !== null);
  }
}
