---
{
  "id": "T-0009",
  "titre": "Panneau calques : calque actif visible et nouveau calque au-dessus",
  "colonne": "fait",
  "priorite": "moyenne",
  "tags": [
    "ui"
  ],
  "cree": "2026-11-27",
  "maj": "2026-11-27",
  "plan": null,
  "fait": "2026-11-27T11:02:21.062Z"
}
---

## Contexte

À l'ouverture du panneau Calques, le calque sélectionné peut être hors de la zone visible (il faut scroller). Un nouveau calque s'ajoute tout en haut de la pile au lieu de se placer près du calque sélectionné.

## Critères d'acceptation

- [ ] À l'ouverture du panneau, le calque sélectionné est visible sans scroller.
- [ ] Un nouveau calque est inséré juste au-dessus du calque sélectionné, et devient le calque actif.
