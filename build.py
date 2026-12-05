from docx import Document
import json, re, os, shutil
base='/mnt/data/pancasila_work'
doc=Document('/mnt/data/MASTER_PENDIDIKAN_PANCASILA_SMP_FASE_D_VII_IX_LENGKAP.docx')
classes={'VII':[],'VIII':[],'IX':[]}
for ti in [8,9,10]:
    for row in doc.tables[ti].rows[1:]:
        code,title,tp=[c.text.strip() for c in row.cells[:3]]
        grade=code.split('-')[0]
        classes[grade].append({'code':code,'title':title,'tp':tp,'element': ('Pancasila' if any(w in title.lower() for w in ['pancasila']) else 'UUD NRI Tahun 1945' if any(w in title.lower() for w in ['uud','hak','kewajiban','peraturan','berpendapat']) else 'Bhinneka Tunggal Ika' if any(w in title.lower() for w in ['keberagaman','budaya','tradisi','kearifan']) else 'NKRI')})
# full text by paragraphs
paras=[]
for p in doc.paragraphs:
    t=p.text.strip()
    if t: paras.append(t)
# tables textual capture for source library
all_tables=[]
for t in doc.tables:
    rows=[[c.text.strip() for c in r.cells] for r in t.rows]
    if rows: all_tables.append(rows)
master={'title':'MASTER PENDIDIKAN PANCASILA SMP FASE D VII–IX','classes':classes,'elements':['Pancasila','UUD NRI Tahun 1945','Bhinneka Tunggal Ika','NKRI'],'dimensions':['Keimanan dan ketakwaan kepada Tuhan YME','Kewargaan','Penalaran kritis','Kreativitas','Kolaborasi','Kemandirian','Kesehatan','Komunikasi'],'paragraphs':paras,'tables':all_tables}
os.makedirs(base+'/www',exist_ok=True)
open(base+'/www/master-pancasila.js','w').write('window.PANCASILA_MASTER='+json.dumps(master,ensure_ascii=False,separators=(',',':'))+';')
