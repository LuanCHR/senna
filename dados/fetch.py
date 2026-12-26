"""Baixa resultados 1984-1994 do f1db (https://github.com/f1db/f1db, licença CC BY 4.0)."""
import requests, concurrent.futures as cf, os, sys
B='https://raw.githubusercontent.com/f1db/f1db/main/src/data/seasons/%d/races/%02d-%s/%s'
GPS='brazil argentina south-africa belgium san-marino france monaco canada detroit dallas united-states united-states-west united-states-east great-britain germany hungary austria netherlands italy europe portugal spain mexico japan australia pacific switzerland luxembourg'.split()
S=requests.Session()
def get(y,r,gp,f):
    try:
        x=S.get(B%(y,r,gp,f),timeout=20)
        return x.text if x.status_code==200 else None
    except Exception as e: return None
def find(y,r):
    for gp in GPS:
        t=get(y,r,gp,'race.yml')
        if t: return gp,t
    return None,None
def do(args):
    y,r=args
    gp,t=find(y,r)
    if not gp: return (y,r,None)
    d=f'raw/{y}/{r:02d}-{gp}'; os.makedirs(d,exist_ok=True)
    open(d+'/race.yml','w').write(t)
    for f in ('race-results.yml','qualifying-results.yml','starting-grid-positions.yml','fastest-laps.yml','pre-qualifying-results.yml'):
        x=get(y,r,gp,f)
        if x: open(f'{d}/{f}','w').write(x)
    return (y,r,gp)
jobs=[(y,r) for y in range(1984,1995) for r in range(1,18)]
with cf.ThreadPoolExecutor(24) as ex:
    res=list(ex.map(do,jobs))
found=[x for x in res if x[2]]
print(len(found)); 
for y in range(1984,1995): print(y,[x[1] for x in found if x[0]==y][-1:], sum(1 for x in found if x[0]==y))
