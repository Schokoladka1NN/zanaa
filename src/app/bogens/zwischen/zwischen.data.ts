export const QUESTIONNAIRE_DATA = {
  info: {
    bogenTitel: "Beurteilungsbogen 2025",
    azubiName: "",
    beruf: "",
    zeitraum: ""
  },
  blocks: [
    {
      title: "Block 1 – Fachliche Kompetenzen",
      questions: [
        {
          text: "Wie gut erledigt der Azubi seine Aufgaben?",
          definition: "Beurteilt die allgemeine Arbeitsqualität."
        },
        {
          text: "Wie gut hält er Termine ein?",
          definition: "Pünktlichkeit und Zuverlässigkeit."
        }
      ]
    },
    {
      title: "Block 2 – Sozialverhalten",
      questions: [
        {
          text: "Wie gut arbeitet er im Team?",
          definition: "Teamfähigkeit und Kooperationsbereitschaft."
        }
      ]
    },
    {
      title: "Block 3 – Persönliche Kompetenzen",
      questions: [
        {
          text: "Selbstständigkeit",
          definition: "Eigeninitiative und Verantwortungsbewusstsein."
        }
      ]
    }
  ]
};
