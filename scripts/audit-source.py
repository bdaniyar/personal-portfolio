"""Limited, reproducible public-source/history audit. Never prints suspected secrets."""
from pathlib import Path
import argparse,hashlib,json,re,subprocess,zipfile,struct
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
root=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', default='docs/evidence/phase04/source-audit.json', help='Report path relative to the repository; select a new phase path to preserve historical results.')
args=parser.parse_args()
patterns={
 'private-key':re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----'),
 'github-token':re.compile(rb'(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{25,})'),
 'llm-key':re.compile(rb'\bsk-[A-Za-z0-9_-]{30,}'),
 'aws-key':re.compile(rb'\bAKIA[A-Z0-9]{16}\b'),
 'private-local-path':re.compile(rb'/Users/[A-Za-z0-9._-]+/'),
 'restricted-source-url':re.compile(rb'https://github\.com/[^\s\)\]\"\']*(?:soup|recruitment|internship|studyhub|university-hotel)[^\s\)\]\"\']*',re.I),
}
findings=[];textFiles=0;metadata=[]
def scan(name,data,scope):
 global textFiles
 if b'\0' in data[:8192] or name.endswith(('.png','.zip','.jpg','.jpeg','.webp','.pdf')):return
 textFiles+=1
 for kind,pattern in patterns.items():
  if pattern.search(data):findings.append({'scope':scope,'path':name,'kind':kind})
files=[Path(name) for name in subprocess.check_output(['git','ls-files','--cached','--others','--exclude-standard','-z'],cwd=root).decode().split('\0') if name]
for relative in files:
 p=root/relative
 if not p.is_file():continue
 data=p.read_bytes();scan(str(relative),data,'working candidate')
 if relative.parts[:2]==('frontend','src'):
  for forbidden in [b'24B031718',b'Thu, 14 - 17']:
   if forbidden in data:findings.append({'scope':'website','path':str(relative),'kind':'submission identifier'})
 if p.suffix=='.png':
  position=8
  while position<len(data):
   size=struct.unpack('>I',data[position:position+4])[0];kind=data[position+4:position+8]
   if kind in [b'tEXt',b'iTXt',b'zTXt',b'eXIf']:metadata.append({'path':str(relative),'chunk':kind.decode()})
   position+=size+12
objects=subprocess.check_output(['git','rev-list','--objects','--all'],cwd=root).decode().splitlines()
blobs=[]
for line in objects:
 sha,_,name=line.partition(' ')
 if subprocess.check_output(['git','cat-file','-t',sha],cwd=root).strip()==b'blob':
  data=subprocess.check_output(['git','cat-file','blob',sha],cwd=root)
  scan(name,data,'reachable Git history');blobs.append(sha)
archive=root/'docs/evidence/initial/FIRST_USABLE_SOURCE.zip'
with zipfile.ZipFile(archive) as z:
 for name in z.namelist():
  if '..' in Path(name).parts or name.startswith('/') or '.private' in Path(name).parts:
   findings.append({'scope':'initial archive','path':name,'kind':'unsafe archive path'})
  if not name.endswith('/'):scan(name,z.read(name),'initial source archive')
requirements=root/'docs/requirements.csv'
baseline=subprocess.check_output(['git','show','f733de1e075cde10a7789eab44eb300ef164b1cf:docs/requirements.csv'],cwd=root)
result={
 'date':datetime.now(ZoneInfo('Asia/Almaty')).date().isoformat(),'generatedAtUTC':datetime.now(timezone.utc).isoformat(),
 'tool':'scripts/audit-source.py','candidateBase':'f733de1e075cde10a7789eab44eb300ef164b1cf',
 'workingFiles':len(files),'reachableGitBlobs':len(blobs),'textItemsScanned':textFiles,
 'patterns':list(patterns),'findings':findings,'imageMetadataChunks':metadata,
 'requirementsUnchanged':requirements.read_bytes()==baseline,
 'requirementsSHA256':hashlib.sha256(requirements.read_bytes()).hexdigest(),
 'limitations':['Pattern scan is not proof that no secret exists.','Approved public professional email and links are intentional.','This scan does not establish asset ownership, visible image content, all metadata formats or hosted behavior; use the approval register and production/hosted checks separately.'],
}
output=root/args.output;output.parent.mkdir(parents=True,exist_ok=True);output.write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({key:result[key] for key in ['workingFiles','reachableGitBlobs','textItemsScanned','findings','imageMetadataChunks','requirementsUnchanged']},indent=2))
if findings or metadata or not result['requirementsUnchanged']:raise SystemExit(1)
