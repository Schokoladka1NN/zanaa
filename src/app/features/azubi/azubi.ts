import { Component, OnInit } from '@angular/core';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-azubi',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './azubi.html',
  styleUrls: ['./azubi.css'],
})
export class Azubi implements OnInit {

  beurteilungen: any[] = [];

  releasedList: any[] = [];
  leaderDoneList: any[] = [];
  confirmedList: any[] = [];

  showPopup = false;
  selected: any = null;
  showDetail = false;

  constructor(
    private router: Router,
    private http: HttpClient,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadMyBeurteilungen();
  }

  openPopup() {
    this.showPopup = true;
    console.log('Aktuelle Beurteilungen (local):', this.beurteilungen);
  }
  closePopup() { this.showPopup = false; }

  selectOption(option: string) {
    this.closePopup();
    if (option === 'Zwischen Gespräch') {
      this.router.navigate(['/zwischen']);
    }
  }

  loadMyBeurteilungen() {
    const user = this.auth.getCurrentUser();

    if (!user) {
      console.warn('Kein eingeloggter User gefunden');
      this.beurteilungen = [];
      return;
    }

    const possibleIds = new Set<string>();
    const addIf = (v: any) => { if (v !== undefined && v !== null) possibleIds.add(String(v)); };

    addIf(user.id);
    addIf(user.nickname);
    addIf(user.username);
    addIf(user.azubiId);

    if (user.vorname || user.nachname) {
      addIf(`${user.vorname ?? ''} ${user.nachname ?? ''}`.trim());
    }

    const url = 'http://localhost:3000/beurteilung';

    this.http.get<any>(url).subscribe({
      next: (list) => {
        let arr: any[] = [];

        if (Array.isArray(list)) {
          arr = list;
        } else if (Array.isArray(list?.beurteilungen)) {
          arr = list.beurteilungen;
        } else if (list && typeof list === 'object') {
          try { arr = Object.values(list).filter(v => v && typeof v === 'object'); }
          catch { arr = []; }
        } else {
          arr = [];
        }

        this.beurteilungen = arr.filter((b: any) => {
          if (!b) return false;
          const bid = b.azubiId ?? b.azubi?.id ?? null;
          if (!bid) return false;
          return possibleIds.has(String(bid));
        });

        // Sortierung nach Status
        this.releasedList = this.beurteilungen.filter(b => b.status === 'released');
        this.leaderDoneList = this.beurteilungen.filter(b => b.status === 'leader_done');
        this.confirmedList = this.beurteilungen.filter(b => b.status === 'confirmed');

        console.log("Released:", this.releasedList);
        console.log("Leader Done:", this.leaderDoneList);
        console.log("Confirmed:", this.confirmedList);
      },

      error: (err) => {
        console.error('Fehler beim Laden der Beurteilungen:', err);
        this.beurteilungen = [];
      }
    });
  }

  openDetail(b: any) {
    this.selected = b;
    this.showDetail = true;
  }

  closeDetail() {
    this.selected = null;
    this.showDetail = false;
  }

  confirm(b: any) {
    const user = this.auth.getCurrentUser();
    if (!b?.id) return;

    const url = `http://localhost:3000/beurteilung/${b.id}/confirm`;

    this.http.put(url, { confirmerId: user?.id ?? null }).subscribe({
      next: () => {
        this.loadMyBeurteilungen();
        this.closeDetail();
      },
      error: (err) => console.error('Fehler beim Bestätigen:', err),
    });
  }

  trackById(index: number, item: any) {
    return item?.id ?? index;
  }

  getBewertungenArray(b: any) {
    if (!b?.bewertungen) return [];
    return Object.entries(b.bewertungen).map(([key, value]) => {
      const arr = Array.isArray(value) ? value : [value, null];
      return {
        key,
        value: arr as [string | null, string | null]
      };
    });
  }
}
