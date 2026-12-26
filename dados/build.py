"""Gera data/senna.js a partir dos resultados do f1db (1984-1994)."""
import json
from load import load, pos
R = load()
S, P = 'ayrton-senna', 'alain-prost'
GP = {'brazil':('Brasil','Brazil'),'san-marino':('San Marino','San Marino'),'monaco':('Mônaco','Monaco'),'belgium':('Bélgica','Belgium'),
 'canada':('Canadá','Canada'),'detroit':('Detroit','Detroit'),'dallas':('Dallas','Dallas'),'france':('França','France'),'great-britain':('Grã-Bretanha','Britain'),
 'germany':('Alemanha','Germany'),'hungary':('Hungria','Hungary'),'austria':('Áustria','Austria'),'netherlands':('Holanda','Netherlands'),'italy':('Itália','Italy'),
 'europe':('Europa','Europe'),'portugal':('Portugal','Portugal'),'spain':('Espanha','Spain'),'mexico':('México','Mexico'),'japan':('Japão','Japan'),'australia':('Austrália','Australia'),
 'united-states':('Estados Unidos','United States'),'south-africa':('África do Sul','South Africa'),'pacific':('Pacífico','Pacific')}
TEAM = {'toleman':'Toleman','lotus':'Lotus','mclaren':'McLaren','williams':'Williams'}
def entry(x, d):
    for e in x['res']:
        if e['driverId'] == d: return e
def qpos(x, d):
    if x['q']:
        for e in x['q']:
            if e['driverId'] == d: return e['position'] if isinstance(e['position'], int) else None
def dnf(e): return pos(e) is None or bool(e.get('reasonRetired'))
def season(d, years):
    out = {}
    for y in years:
        rs = [(x, entry(x, d)) for x in R if x['year'] == y]; rs = [(x, e) for x, e in rs if e]
        if not rs: continue
        poles = sum(1 for x, e in rs if qpos(x, d) == 1)
        wins = sum(1 for x, e in rs if pos(e) == 1)
        pod = sum(1 for x, e in rs if pos(e) and pos(e) <= 3)
        pw = sum(1 for x, e in rs if qpos(x, d) == 1 and pos(e) == 1)
        gr = [qpos(x, d) for x, e in rs if qpos(x, d)]; fin = [pos(e) for x, e in rs if pos(e)]
        out[y] = dict(team=TEAM.get(rs[0][1]['constructorId'], rs[0][1]['constructorId']), starts=len(rs), wins=wins, poles=poles, podiums=pod,
            dnfs=sum(1 for x, e in rs if dnf(e)), poleWins=pw, avgGrid=round(sum(gr)/len(gr), 1) if gr else None, avgFinish=round(sum(fin)/len(fin), 1) if fin else None)
    return out
years = list(range(1984, 1995))
sen = season(S, years); pro = season(P, years)
# confronto direto
h2h = {}
for y in years:
    if y not in sen or y not in pro: continue
    a = dict(races=0, finBothSenna=0, finBothProst=0, qSenna=0, qProst=0, sennaOnly=0, prostOnly=0)
    for x in R:
        if x['year'] != y: continue
        es, ep = entry(x, S), entry(x, P)
        if not es or not ep: continue
        a['races'] += 1
        qs, qp = qpos(x, S), qpos(x, P)
        if qs and qp: a['qSenna' if qs < qp else 'qProst'] += 1
        ps, pp = pos(es), pos(ep)
        if ps and pp: a['finBothSenna' if ps < pp else 'finBothProst'] += 1
    a['teammates'] = y in (1988, 1989)
    h2h[y] = a
# poles
poles = []
for x in R:
    e = entry(x, S)
    if e and qpos(x, S) == 1:
        poles.append(dict(year=x['year'], round=x['round'], gp=x['gp'], finish=pos(e), status=('DNF' if dnf(e) else None), won=pos(e) == 1))
# Mônaco
mon = []
for x in R:
    if x['gp'] != 'monaco': continue
    e = entry(x, S)
    mon.append(dict(year=x['year'], grid=qpos(x, S) if e else None, finish=pos(e) if e else None, started=bool(e), dnf=bool(e and dnf(e)), reason=(e or {}).get('reasonRetired'),
                    team=TEAM.get(e['constructorId']) if e else None, winner=next((r['driverId'] for r in x['res'] if pos(r) == 1), None)))
# todas as corridas dele
races = []
for x in R:
    e = entry(x, S)
    if e: races.append(dict(year=x['year'], round=x['round'], gp=x['gp'], date=x['date'], grid=qpos(x, S), finish=pos(e), dnf=dnf(e), reason=e.get('reasonRetired'), team=TEAM.get(e['constructorId'])))
out = dict(gp={k: dict(pt=v[0], en=v[1]) for k, v in GP.items()}, senna=sen, prost=pro, h2h=h2h, poles=poles, monaco=mon, races=races,
           totals=dict(wins=sum(v['wins'] for v in sen.values()), poles=sum(v['poles'] for v in sen.values()), podiums=sum(v['podiums'] for v in sen.values()), starts=sum(v['starts'] for v in sen.values())))
open('senna.json', 'w').write(json.dumps(out, ensure_ascii=False, indent=1))
print(out['totals']); print(sen[1988]); print(pro[1988]); print(h2h[1988]); print(h2h[1989]); print(len(poles), sum(p['won'] for p in poles)); print(mon)
