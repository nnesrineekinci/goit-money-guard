# Money Guard

Personal finance tracker. Register, log in, add income and expenses, see your
balance, monthly statistics and the current USD/EUR exchange rate.

Live: https://YOUR_GITHUB_NAME.github.io/goit-money-guard/

## Stack

React, Vite, Redux Toolkit, redux-persist, React Router (lazy routes),
react-hook-form + Yup, react-datepicker, Chart.js (react-chartjs-2),
react-hot-toast, react-loader-spinner, react-responsive, axios.

Backend: https://wallet.b.goit.study/docs  
Exchange rate: Monobank API (cached in localStorage for one hour).

## Run locally

```bash
npm install
cp .env.template .env
npm run dev
```

## Environment variables

See `.env.template`:

| Name | What it is |
| --- | --- |
| `VITE_API_URL` | Money Guard backend API |
| `VITE_MONOBANK_URL` | Monobank currency endpoint |

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build (also creates `dist/404.html` for GitHub Pages routing)
- `npm run deploy` - build and publish `dist` to the `gh-pages` branch

## Structure

```
src/
  components/   reusable components (forms, modals, header, charts ...)
  pages/        pages and dashboard tabs (lazy loaded)
  redux/        store, auth / finance / statistics / currency / global slices
  services/     axios instance
  utils/        validation, formatting, constants
```
