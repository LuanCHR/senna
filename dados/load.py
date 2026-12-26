import yaml,glob,os
def load():
    races=[]
    for d in sorted(glob.glob('raw/*/*')):
        y=int(d.split('/')[1]); r=yaml.safe_load(open(d+'/race.yml'))
        def L(f):
            p=f'{d}/{f}'; return yaml.safe_load(open(p)) if os.path.exists(p) else None
        races.append(dict(year=y,round=r['round'],gp=r['grandPrixId'],date=str(r['date']),laps=r.get('laps'),res=L('race-results.yml') or [],q=L('qualifying-results.yml'),grid=L('starting-grid-positions.yml'),meta=r))
    return races
def pos(e):
    p=e.get('position'); return p if isinstance(p,int) else None
