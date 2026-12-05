from docx import Document
import re,json,os
D=Document('/mnt/data/MASTER_PENDIDIKAN_PANCASILA_SMP_FASE_D_VII_IX_LENGKAP.docx')
# locate all module paragraph headings and collect explanatory paragraph blocks
heads=[]
for i,p in enumerate(D.paragraphs):
 t=p.text.strip()
 m=re.match(r'((?:VII|VIII|IX)-M\d{2})\s*\|\s*(.*)',t)
 if m: heads.append((i,m.group(1),m.group(2)))
mods={}
for n,(idx,code,title) in enumerate(heads):
 end=heads[n+1][0] if n+1<len(heads) else next((i for i in range(idx+1,len(D.paragraphs)) if 'BAGIAN XI' in D.paragraphs[i].text),len(D.paragraphs))
 paras=[D.paragraphs[j].text.strip() for j in range(idx+1,end) if D.paragraphs[j].text.strip()]
 ti=18+n
 rows=[]
 if ti<len(D.tables):
  for row in D.tables[ti].rows:
   vals=[c.text.strip().replace('\n',' / ') for c in row.cells]
   if any(vals): rows.append(vals)
 # scenario tables are paired, 2 tables per module
 scen=[]
 for si in [54+2*n,55+2*n]:
  if si<len(D.tables):
   sr=[]
   for row in D.tables[si].rows:
    vals=[c.text.strip().replace('\n',' / ') for c in row.cells]
    if any(vals): sr.append(vals)
   if sr: scen.append(sr)
 mods[code]={'title':title,'sourceParagraphs':paras,'moduleTable':rows,'scenarioTables':scen}
# global assessments/proyek/lkpd source content from paragraphs and tables 44-53
extra={'assessmentTables':[], 'projectTables':[]}
for ti in range(44,54):
 rows=[]
 for row in D.tables[ti].rows:
  vals=[c.text.strip().replace('\n',' / ') for c in row.cells]
  if any(vals): rows.append(vals)
 extra['assessmentTables' if ti in [44,45,46] else 'projectTables'].append(rows)
# add to JS object
p='/mnt/data/pancasila_work/www/master-pancasila.js'
s=open(p).read().rstrip(); assert s.endswith(';')
s=s[:-1]+';\nwindow.PANCASILA_DETAIL='+json.dumps({'modules':mods,'resources':extra},ensure_ascii=False,separators=(',',':'))+';\n'
open(p,'w').write(s)
print('modules',len(mods),'source paragraphs',sum(len(v['sourceParagraphs']) for v in mods.values()),'scenario tables',sum(len(v['scenarioTables']) for v in mods.values()))
# rebuild scenario table mapping in reliable pass
for n,(idx,code,title) in enumerate(heads):
 scen=[]
 for si in (54+2*n,55+2*n):
  if si < len(D.tables):
   sr=[[c.text.strip().replace('\n',' / ') for c in row.cells] for row in D.tables[si].rows]
   if sr: scen.append(sr)
 mods[code]['scenarioTables']=scen
# replace final detail assignment with refreshed payload
s=open(p,'r').read()
s=s[:s.index('window.PANCASILA_DETAIL=')]
s += 'window.PANCASILA_DETAIL='+json.dumps({'modules':mods,'resources':extra},ensure_ascii=False,separators=(',',':'))+';\n'
open(p,'w').write(s)
print('scenario tables',sum(len(v['scenarioTables']) for v in mods.values()))
