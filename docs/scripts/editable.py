from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parent.parent
with ZipFile(root/'可编辑稿与配图.zip','w',compression=ZIP_DEFLATED,compresslevel=9) as z:
 for p in [root/'assets/brand.svg',root/'DeepSeek使用说明蓝皮书.md',*sorted((root/'assets').glob('guide-*.svg')),root/'examples/first_request.py',root/'examples/read-aloud-timer.html',*sorted((root/'practice').glob('*.*'))]:
  if not p.name.startswith('.'):z.write(p,p.relative_to(root))
