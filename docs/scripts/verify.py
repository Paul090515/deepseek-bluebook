from pathlib import Path
import json,csv,re,base64,zipfile,xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
name='DeepSeek使用说明蓝皮书'
def read(n):return (root/n).read_text(encoding='utf-8-sig')
def rows(n):return list(csv.DictReader(read('practice/'+n).splitlines()))
html=read('index.html')
assert html==read(name+'.html')
book=json.loads(read('book.json'))
manifest=json.loads(read('manifest.json'))
md=read(name+'.md')
assert len(book['chapters'])==manifest['chapters']==20
assert manifest['coverIcon']=='assets/brand.svg'
icon=(root/manifest['coverIcon']).read_bytes()
assert base64.b64encode(icon).decode() in html and 'assets/brand.svg' in md
assert manifest['figures']==20 and manifest['prompts']==html.count('class="prompt"')
assert '<!--FIG-->' not in html+md and '/Users/' not in html+md
assert not re.search(r'(?:src|href)="(?:file:|assets/|practice/)',html)
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.local=[];self.downloads=[];self.urls=set()
 def handle_starttag(self,tag,attrs):
  kv=dict(attrs)
  if 'id' in kv:
   assert kv['id'] not in self.ids
   self.ids.add(kv['id'])
  if tag!='a':return
  u=kv.get('href','')
  if u.startswith('#'):self.local.append(u[1:])
  assert not u.startswith('http:'),u
  if u.startswith('https://'):self.urls.add(u)
  if 'download' in kv:
   f=kv['download']
   p=root/'可编辑稿与配图.zip' if f.endswith('.zip') else root/('examples' if f.endswith(('.py','.html')) else 'practice')/f
   assert base64.b64decode(u.split(',',1)[1],validate=True)==p.read_bytes()
   self.downloads.append(f)
parser=Parser();parser.feed(html)
assert not set(parser.local)-parser.ids
assert len(set(parser.downloads))==7
assert parser.urls==set(json.loads(read('sources.json'))['urls'])
for i,c in enumerate(book['chapters'],1):
 s=read('chapters/'+c['file'])
 assert s.count('<!--FIG-->')==1 and s.count('## 官方参考')==1 and '```text' in s
 assert s.count('```')==2*s.count('```text')
 assert s.count('```text')==(2 if 6<=i<=8 else 1)
 assert c['title'] in html and c['title'] in md and 'task-'+str(i) in parser.ids
 ET.parse(root/f'assets/guide-{i:02}.svg')
for path in re.findall(r'\]\(((?:assets|practice|examples)/[^)]+)\)',md):assert (root/path).is_file(),path
with zipfile.ZipFile(root/'可编辑稿与配图.zip') as z:
 assert z.testzip() is None and len(z.namelist())==28
 assert all(z.read(n)==(root/n).read_bytes() for n in z.namelist())
assert manifest['prompts']==23 and 'class="prompt example"' not in html
assert all(s in read('practice/06-筹备便笺.txt') for s in ['二楼阅览室','18:45','19:00','20:10','尚未敲定'])
def count(data):
 current={}
 for r in data:
  code,version,people=r['报名号'],int(r['版本']),int(r['人数'])
  if version<=0 or people<=0 or r['状态'] not in ('已确认','候补','已取消'):raise ValueError('无效记录')
  versions=current.setdefault(code,{})
  versions.setdefault(version,set()).add((r['状态'],people))
 result=[]
 for versions in current.values():
  final=versions[max(versions)]
  if len(final)!=1:raise ValueError('版本冲突')
  result.extend(final)
 return tuple(sum(n for s,n in result if s==state) for state in ('已确认','候补','已取消'))
data=rows('07-报名变更.csv')
assert len(data)==9 and count(data)==count(reversed(data))==(9,1,2)
assert sum(int(r['人数']) for r in data if r['状态']=='已确认')==13
for bad in [{'版本':'0'},{'人数':'0'},{'人数':'3'},{'状态':'未知'}]:
 try:count(data+[{**data[0],**bad}])
 except ValueError:pass
 else:raise AssertionError('未拒绝错误记录')
assert read('assets/guide-08.svg')==read('assets/seats.svg')
assert (root/'practice/08-座位图.png').read_bytes()[:8]==bytes.fromhex('89504e470d0a1a0a')
text=[e.text for e in ET.parse(root/'assets/seats.svg').iter('{http://www.w3.org/2000/svg}text')]
seats={v:text[i+1] for i,v in enumerate(text) if re.fullmatch('[ABC]0[1-6]',v)}
assert len(seats)==18 and list(seats.values()).count('已订')==9 and list(seats.values()).count('停用')==3
free={k for k,v in seats.items() if v=='可选'}
assert free=={'A03','A04','B04','B05','B06','C03'}
def triples(available):
 groups=[{f'{r}0{j}' for j in range(i,i+3)} for r in 'ABC' for i in [1,4]]
 return [g for g in groups if g<=available]
assert triples(free)==[{'B04','B05','B06'}] and not triples(free-{'B05'})
assert all(x in read('practice/答案与复算.md') for x in ['18:45','二楼阅览室','剩余 6 席','B04 至 B06'])
print('已核对章节、内嵌下载、配图、练习、示例与可编辑包',len(parser.urls),'个来源链接')
