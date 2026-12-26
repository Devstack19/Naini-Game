# Asset licences

Every asset that ships in the game or is used to make it. Add a line before you commit a new asset.
"Not recorded" means the repo does not say. Check it before release.

## In the app (`game/app/src/main/assets/`)
| File | Source | Author | Licence | Date added |
|---|---|---|---|---|
| `asphalt-*.jpg` | https://polyhaven.com/a/asphalt_02 | Poly Haven; artist not recorded | CC0 | Prototype |
| `plaster-*.jpg` | https://polyhaven.com/a/plastered_stone_wall | Poly Haven; artist not recorded | CC0 | Prototype |
| `forest-*.jpg` | https://polyhaven.com/a/forest_ground_04 | Poly Haven; artist not recorded | CC0 | Prototype |
| `clouds.jpg` | Rendered by `game/tools/foliage.py`; sky from https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky | Project, Poly Haven | CC0 source | Prototype |
| `oak.png` | Rendered by `game/tools/foliage.py` from the project's own tree model | Project | Project's own | Prototype |
| `stand.glb` | The project's Tallital model, `source/tallital.py` | Project | Project's own. **Has real names on its signs** | Prototype |
| `run.js` | Three.js 0.160.1 and the game code, https://threejs.org | Three.js authors, project | MIT for Three.js (`THREE-LICENSE.txt`) | Prototype |

## Map data
| File | Source | Licence |
|---|---|---|
| `game/src/geo.json`, `game/src/city.json`, `game/data/*.osm` | OpenStreetMap contributors | ODbL 1.0. The files we made from it stay under ODbL |
| `game/src/buildings.json`, `game/data/naini.gz`, `west.gz`, `index.csv` | Microsoft Global ML Building Footprints, release of 23 February 2026 | CDLA Permissive 2.0 (`CDLA-Permissive-2.0.txt`), as recorded in `game/README.md` |
| `game/src/elevation.json`, `game/data/N29E079.hgt.gz` | AWS Terrain Tiles, Skadi N29E079 | Check the required credit line before release |

Keep the credit on the map screen: "© OpenStreetMap contributors (ODbL) · Microsoft footprints (CDLA 2.0)".

## Source only
| File | Source | Licence |
|---|---|---|
| `game/data/sky.hdr` | https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky | CC0 |
| `source/signs/*.png` | Drawn by `source/lettering.ps1` | Project's own drawings, but see below |

## Real names to replace before release
- **Signs in the 3D bus stand:** Tata, Uttarakhand Transport Corporation, Bishop Shaw Inter College, and the bank, telecom, hotel, tea, mill and tour signs in `source/signs`.
- **Signs drawn in `main.js`:** Saras Mart, Organic Uttarakhand, Uttarakhand Parivahan Nigam, Boat House Club, Capitol Cinema.
- **Map labels in `city.json`:** real hotels, clinics, schools, a courier company and shops. Place names such as Snow View, Naini Peak and Raj Bhavan may stay.

## Not decided
- The repo has no licence file at its root. The owner must choose one.
