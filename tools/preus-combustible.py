"""Actualitza pressupost/combustible.json (preu del gasoil i la benzina 95) cada dia.

1. Primer prova el Ministeri (mediana de les gasolineres de la província de Barcelona).
   Sovint refusa connexions de fora d'Espanya, com els servidors de GitHub.
2. Si falla, fa servir l'històric del Weekly Oil Bulletin de la Comissió Europea
   (última mitjana setmanal d'Espanya, amb impostos).
Si cap de les dues fonts respon, no toca res i acaba sense error."""
import json, statistics, urllib.request, datetime, sys, re, io

UA = {"User-Agent": "Mozilla/5.0", "Accept": "*/*"}
AVUI = datetime.date.today().isoformat()


def baixa(url, t=120):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=t).read()


def ministeri():
    d = json.loads(baixa("https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/"
                         "PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/08"))

    def med(camp):
        v = [float(x) for e in d.get("ListaEESSPrecio", [])
             for x in [(e.get(camp) or "").replace(",", ".").strip()] if re.fullmatch(r"\d+\.\d+", x)]
        v = [f for f in v if 0.5 < f < 4]
        if len(v) < 50:
            raise ValueError(f"poques dades {camp}")
        return round(statistics.median(v), 3)

    return {"gasoil": med("Precio Gasoleo A"), "benzina": med("Precio Gasolina 95 E5"),
            "data": AVUI, "zona": "província de Barcelona (mediana de les gasolineres)",
            "font": "Ministeri, geoportalgasolineras.es"}


def historic():
    """Fitxer històric del butlletí de la UE: l'última setmana d'Espanya, amb la seva data."""
    import openpyxl
    url = ("https://energy.ec.europa.eu/document/download/906e60ca-8b6a-44e7-8589-652854d2fd3f_en"
           "?filename=Weekly_Oil_Bulletin_Prices_History_maticni_4web.xlsx")
    wb = openpyxl.load_workbook(io.BytesIO(baixa(url, 300)), data_only=True, read_only=True)
    ws = wb["Prices with taxes"]
    cap = None
    for r in ws.iter_rows(max_row=40, values_only=True):
        if cap is None:
            cap = [str(c or "") for c in r]
            ib, id_ = cap.index("ES_price_with_tax_euro95"), cap.index("ES_price_with_tax_diesel")
            continue
        if isinstance(r[0], datetime.datetime) and r[ib] and r[id_]:
            b, g = round(float(r[ib]) / 1000, 3), round(float(r[id_]) / 1000, 3)
            if not (0.5 < b < 4 and 0.5 < g < 4):
                raise ValueError(f"Valors estranys {b} {g}")
            return {"gasoil": g, "benzina": b, "data": r[0].date().isoformat(),
                    "zona": "mitjana d'Espanya, butlletí setmanal de la UE",
                    "font": "Comissió Europea, Weekly Oil Bulletin"}
    raise ValueError("No hi ha cap fila amb preus d'Espanya")


out = None
for f in (ministeri, historic):
    try:
        out = f()
        break
    except Exception as e:
        print(f.__name__, "ha fallat:", e)
if not out:
    print("Cap font ha respost; no es canvia res.")
    sys.exit(0)
json.dump(out, open("pressupost/combustible.json", "w"), ensure_ascii=False, indent=1)
print(out)
