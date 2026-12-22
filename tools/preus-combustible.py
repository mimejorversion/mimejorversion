"""Baixa els preus de les gasolineres de la província de Barcelona (Ministeri,
geoportalgasolineras.es) i desa la mediana del gasoil A i la benzina 95 a
pressupost/combustible.json, que la calculadora llegeix sola."""
import json, statistics, urllib.request, datetime, sys

URL = ("https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/"
       "PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/08")
req = urllib.request.Request(URL, headers={"Accept": "application/json", "User-Agent": "Mozilla/5.0"})
try:
    d = json.load(urllib.request.urlopen(req, timeout=120))
except Exception as e:
    # El Ministeri sovint refusa connexions de fora d'Espanya (servidors de GitHub).
    # No és greu: la calculadora ja demana els preus directament des del navegador.
    print("No s'han pogut baixar els preus:", e)
    sys.exit(0)

def mediana(camp):
    v = []
    for e in d.get("ListaEESSPrecio", []):
        x = (e.get(camp) or "").replace(",", ".").strip()
        try:
            f = float(x)
        except ValueError:
            continue
        if 0.5 < f < 4:
            v.append(f)
    if len(v) < 50:
        sys.exit(f"Massa poques dades per a {camp}: {len(v)}")
    return round(statistics.median(v), 3)

out = {
    "gasoil": mediana("Precio Gasoleo A"),
    "benzina": mediana("Precio Gasolina 95 E5"),
    "data": datetime.date.today().isoformat(),
    "zona": "província de Barcelona (mediana de les gasolineres)",
    "font": "Ministeri, geoportalgasolineras.es",
}
json.dump(out, open("pressupost/combustible.json", "w"), ensure_ascii=False, indent=1)
print(out)
