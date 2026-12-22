"""Actualitza pressupost/combustible.json (preu del gasoil i la benzina 95) cada dia.

1. Primer prova el Ministeri (mediana de les gasolineres de la província de Barcelona).
   Sovint refusa connexions de fora d'Espanya, com els servidors de GitHub.
2. Si falla, fa servir el Weekly Oil Bulletin de la Comissió Europea (mitjana
   setmanal d'Espanya, amb impostos).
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


def butlleti_ue():
    import openpyxl
    pag = baixa("https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en").decode("utf-8", "ignore")
    links = re.findall(r'href="([^"]*document/download/[^"]*)"', pag)
    link = next((l for l in links if re.search(r"with(%20|\s|_)Taxes", l, re.I) and "History" not in l), None)
    if not link:
        link = "https://energy.ec.europa.eu/document/download/264c2d0f-f161-4ea3-a777-78faae59bea0_en"
    link = link.replace("&amp;", "&")
    if link.startswith("/"):
        link = "https://energy.ec.europa.eu" + link
    m = re.search(r"(\d{4}-\d{2}-\d{2})\.xlsx", link)
    wb = openpyxl.load_workbook(io.BytesIO(baixa(link)), data_only=True, read_only=True)
    ws = wb.worksheets[0]
    files = [list(r) for r in ws.iter_rows(max_row=80, values_only=True)]
    col_b = col_d = None
    for r in files:
        for i, c in enumerate(r):
            s = str(c or "").lower()
            if col_b is None and "super" in s and "95" in s:
                col_b = i
            if col_d is None and ("gas oil" in s or "gasoil" in s or "diesel" in s) and "heat" not in s and "chauff" not in s:
                col_d = i
        if col_b is not None and col_d is not None:
            break
    fila = next((r for r in files if any(re.fullmatch(r"(spain|españa|espagne|es)", str(c or "").strip(), re.I) for c in r[:3])), None)
    if fila is None or col_b is None or col_d is None:
        for r in files[:25]:
            print(r[:10])
        raise ValueError(f"No trobo la fila d'Espanya o les columnes ({col_b}, {col_d})")

    def num(x):
        f = float(str(x).replace(".", "").replace(",", ".")) if isinstance(x, str) else float(x)
        return round(f / 1000 if f > 100 else f, 3)

    b, g = num(fila[col_b]), num(fila[col_d])
    if not (0.5 < b < 4 and 0.5 < g < 4):
        raise ValueError(f"Valors estranys {b} {g}")
    data = None
    for r in files[:15]:
        for c in r:
            if isinstance(c, (datetime.datetime, datetime.date)):
                data = c.date().isoformat() if isinstance(c, datetime.datetime) else c.isoformat()
                break
            t = re.search(r"(\d{1,2})[/.-](\d{1,2})[/.-](20\d\d)", str(c or ""))
            if t:
                data = f"{t.group(3)}-{int(t.group(2)):02d}-{int(t.group(1)):02d}"
                break
        if data:
            break
    print("Data trobada al full:", data, "| al nom del fitxer:", m.group(1) if m else None)
    return {"gasoil": g, "benzina": b, "data": data or (m.group(1) if m else AVUI),
            "zona": "mitjana d'Espanya (butlletí setmanal de la UE)",
            "font": "Comissió Europea, Weekly Oil Bulletin"}


def historic():
    """Fitxer històric del butlletí: l'última fila d'Espanya, amb la seva data."""
    import openpyxl
    url = ("https://energy.ec.europa.eu/document/download/906e60ca-8b6a-44e7-8589-652854d2fd3f_en"
           "?filename=Weekly_Oil_Bulletin_Prices_History_maticni_4web.xlsx")
    wb = openpyxl.load_workbook(io.BytesIO(baixa(url, 300)), data_only=True, read_only=True)
    print("Fulls:", wb.sheetnames)
    ws = wb.worksheets[0]
    for i, r in enumerate(ws.iter_rows(max_row=6, max_col=40, values_only=True)):
        print("fila", i, r)
    raise ValueError("només diagnòstic")


out = None
for f in (historic,):
    try:
        f()
    except Exception as e:
        print(f.__name__, ":", e)
for f in (ministeri, butlleti_ue):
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
