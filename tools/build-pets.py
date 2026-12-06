#!/usr/bin/env python3
"""Build dist/Pet-Adoption-Center.html: the Pet Adoption Center game in ONE file to download.

All CSS and JS are put inside the page, so it works offline by double-clicking it.
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
game = root / 'pet-adoption'
html = (game / 'index.html').read_text()
css = (game / 'style.css').read_text()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: '<script>\n' + (game / m.group(1)).read_text().replace('</script>', '<\\/script>') + '\n</script>', html)
out = root / 'dist' / 'Pet-Adoption-Center.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html)
print('wrote', out)
