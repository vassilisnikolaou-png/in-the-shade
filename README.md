# In the Shade (v1.1)

Ένα μικρό παιχνίδι για κινητό: κινείς τον ήλιο με το δάχτυλο και κρατάς το καρότσι με το παγωτό στη σκιά.
Ο φάκελος είναι μια εφαρμογή ιστού (PWA). Ανεβαίνει στο GitHub Pages και από εκεί **εγκαθίσταται στο κινητό με δικό της εικονίδιο**, ανοίγει σε πλήρη οθόνη και παίζει **χωρίς internet**.

## 1. Ανέβασμα στο GitHub Pages (μία φορά)
1. Στο github.com: **New repository**, με όνομα `in-the-shade`, **Public**, και πατάς Create.
2. **Add file → Upload files**. Σέρνεις μέσα **όλα τα περιεχόμενα** αυτού του φακέλου (index.html, three.min.js, sw.js, manifest.webmanifest, .nojekyll και τους φακέλους icons και fonts). Μετά **Commit changes**.
3. **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. Σε 1-2 λεπτά το παιχνίδι είναι online στο:
   `https://vassilisnikolaou-png.github.io/in-the-shade/`

## 2. Εγκατάσταση στο κινητό
- **iPhone (Safari):** ανοίγεις τον σύνδεσμο, πατάς **Share → Add to Home Screen** και μετά **Add**.
- **Android (Chrome):** ανοίγεις τον σύνδεσμο, πατάς **⋮ → Install app** (ή «Προσθήκη στην αρχική οθόνη»).

Από εκεί και πέρα το «In the Shade» εμφανίζεται με το εικονίδιό του, όπως κάθε άλλη εφαρμογή.

## 3. Όταν βγαίνει νέα έκδοση
Ανεβάζεις τα νέα αρχεία πάνω από τα παλιά. Στο `sw.js` αλλάζεις το `VERSION`, π.χ. `in-the-shade-v1.2`, ώστε τα κινητά να κατεβάσουν την καινούργια έκδοση. Η πρόοδος των παικτών (αστέρια, καρότσι, γεύσεις) μένει στη συσκευή τους.

## Τι περιέχει
- `index.html`: ολόκληρο το παιχνίδι (20 πίστες, gelateria, μουσική, εφέ)
- `three.min.js`: η μηχανή 3D (Three.js r128, MIT license)
- `sw.js`, `manifest.webmanifest`: για την εγκατάσταση και τη λειτουργία offline
- `icons/`: εικονίδια εφαρμογής (1024, 512, 192, 180, 32 και maskable για Android)
- `fonts/`: DM Serif Display και Manrope (SIL Open Font License)
