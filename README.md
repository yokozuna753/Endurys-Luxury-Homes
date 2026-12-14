# Endurys Luxury Homes

Website of Endurys Luxury Homes LLC, a custom luxury home builder in Miami, Florida.
Live at https://endurysluxuryhomes.com.

The app is a React and Vite single-page site in `frontend/`. Property data and images are stored in the repo.

## Run it

You need Node.js and [Git LFS](https://git-lfs.com). Run `git lfs install` before cloning, otherwise the images arrive as small text files. The clone is about 445 MB.

```sh
cd frontend
npm ci
npm run dev
```

Maps and address autocomplete need a Google Maps key in `frontend/.env`:

```
VITE_GOOGLE_MAPS_API_KEY=<your key>
```

Other commands: `npm run build`, `npm run preview`, `npm run lint`.

## Making changes

AI agents and anyone new to the code should start with [AGENTS.md](AGENTS.md). It links to the detailed guides in [docs/agents/](docs/agents/).
