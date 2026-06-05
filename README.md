# Camille Dumont — Book de mannequin

> ⚠️ Projet **fictif**, réalisé dans un but d'apprentissage.

Book de mannequinat éditorial : une application web présentant le profil fictif de Camille Dumont, organisée en 4 pages navigables — Cover, Profil, Portfolio, Contact.

🔗 **Démo en ligne** : [https://book-camille-dumont.vercel.app/]

## Aperçu

- 4 pages navigables depuis la barre de navigation
- Direction artistique éditoriale sombre (charcoal `#111` · ivoire `#F4EFE8` · or `#C8A96A`)
- Typographies Playfair Display & DM Sans
- Animation d'entrée à chaque changement de page
- Entièrement responsive (mobile · tablette · desktop)

## Stack technique

- **React** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (configuration CSS-first via `@theme`)

## Démarrage

```bash
git clone [url-du-dépôt]
cd book-camille-dumont
npm install
npm run dev
```

| Commande          | Effet                    |
| ----------------- | ------------------------ |
| `npm run dev`     | Serveur de développement |
| `npm run build`   | Build de production      |
| `npm run preview` | Prévisualise le build    |

## Structure

```
src/
├── components/   # SectionLabel, InfoBlock, Navbar
├── pages/        # Cover, Profil, Portfolio, Contact
├── page.ts       # Type PageId + liste ordonnée des pages
├── App.tsx       # État de navigation + rendu de la page active
├── index.css     # Thème Tailwind (couleurs, polices, animation)
└── main.tsx
```

## Crédits

- Photographies : [Unsplash](https://unsplash.com)
- Polices : Playfair Display & DM Sans (Google Fonts)

## Avertissement

Le personnage, ses mensurations, l'agence et les clients cités sont **entièrement fictifs**. Ce projet n'a qu'une visée pédagogique.
