import { Router } from "express";
import { loadBeurteilungen, saveBeurteilungen } from "../services/beurteilungService.js";

const router = Router();

// POST /beurteilung/save
router.post("/save", (req, res) => {
  try {
    const newEntry = req.body;

    const all = loadBeurteilungen();

const entry = {
  id: Date.now(),
  timestamp: new Date().toISOString(),

  azubiId: newEntry.azubiId ?? null,
  abteilungsleiterId: newEntry.abteilungsleiterId ?? null,
  assignedTo: newEntry.assignedTo ?? null,

  zeitraum: newEntry.zeitraum ?? null,
  bereich: newEntry.bereich ?? null,

  // NEUE STRUKTUR
  bewertungen: newEntry.bewertungen ?? {},

  kommentar: newEntry.kommentar ?? "",
  status: newEntry.status ?? "released",
  confirmed: false,
  confirmedAt: null
};


    all.push(entry);
    saveBeurteilungen(all);

    res.json({ message: "Beurteilung gespeichert!", success: true, id: entry.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fehler beim Speichern" });
  }
});

// GET /beurteilung/   -> alle Beurteilungen (Array)
router.get("/", (req, res) => {
  const all = loadBeurteilungen();
  res.json(all);
});

// GET /beurteilung/assigned/:assignedTo
router.get("/assigned/:assignedTo", (req, res) => {
  const assignedTo = req.params.assignedTo;
  const all = loadBeurteilungen();
  const list = all.filter(b => b.assignedTo === assignedTo);
  res.json(list);
});

// GET /beurteilung/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const all = loadBeurteilungen();
  const found = all.find(b => b.id === id);
  if (!found) return res.status(404).json({ message: "Nicht gefunden" });
  res.json(found);
});

// PUT /beurteilung/:id/leader  -> Abteilungsleiter speichert seine Antworten
router.put("/:id/leader", (req, res) => {
  try {
    const id = Number(req.params.id);
    const { leaderAnswers, leaderKommentar, leaderId } = req.body;

    const all = loadBeurteilungen();
    const idx = all.findIndex(b => b.id === id);
    if (idx === -1) return res.status(404).json({ message: "Nicht gefunden" });

    const bewertungen = all[idx].bewertungen || {};

    for (const frage in leaderAnswers) {
      const leaderValue = leaderAnswers[frage];

      // Falls Azubi keine Antwort gesetzt hat
      if (!bewertungen[frage]) {
        bewertungen[frage] = [null, null];
      }

      // Falls Azubi-Antwort NULL -> "" ersetzen
      if (bewertungen[frage][0] === null) {
        bewertungen[frage][0] = "";
      }

      // Leader-Antwort null durch "" ersetzen
      bewertungen[frage][1] = leaderValue ?? "";
    }

    all[idx].bewertungen = bewertungen;
    all[idx].abteilungsleiterId = leaderId ?? all[idx].abteilungsleiterId;
    all[idx].kommentar = leaderKommentar ?? "";
    all[idx].status = "leader_done";

    saveBeurteilungen(all);

    res.json({ message: "Leader-Antworten gespeichert", success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fehler beim Speichern der Leader-Antworten" });
  }
});



// PUT /beurteilung/:id/confirm -> Azubi bestätigt das Endergebnis
router.put("/:id/confirm", (req, res) => {
  try {
    const id = Number(req.params.id);
    const { confirmerId } = req.body;

    const all = loadBeurteilungen();
    const idx = all.findIndex(b => b.id === id);
    if (idx === -1) return res.status(404).json({ message: "Nicht gefunden" });

    all[idx].confirmed = true;
    all[idx].confirmedAt = new Date().toISOString();
    all[idx].confirmedBy = confirmerId ?? null;
    all[idx].status = "confirmed";
    saveBeurteilungen(all);

    res.json({ message: "Beurteilung bestätigt", success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fehler beim Bestätigen" });
  }
});

export default router;
