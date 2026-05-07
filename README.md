# Plectrum Platform

App central da plataforma Plectrum: login, home e acesso aos modulos.

## Rodar localmente

1. Instale as dependencias:

```bash
npm install
```

2. Crie `.env.local` baseado em `.env.example`.

3. Rode a plataforma em uma porta diferente do app de escalas:

```bash
npm run dev -- --port 5174
```

4. Rode o app de escalas em outro terminal:

```bash
cd ../escalas
npm run dev -- --port 5173
```

## Variaveis

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SCALES_APP_URL=http://localhost:5173
```

Em producao, `VITE_SCALES_APP_URL` pode virar `/scales` se a hospedagem publicar
todos os apps no mesmo dominio por rotas.
"# Plectrum" 
