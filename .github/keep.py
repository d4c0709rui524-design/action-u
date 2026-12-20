# 仕事スペースとの接続と新しいURLを、上書きされても自動で戻す（keep-connection.yml から実行）
import glob, os
SITE = os.environ['SITE']; DOMAIN = os.environ['DOMAIN']; TAG = '<script src="%sau-space.js" defer></script>'
OLD = 'https://d4c0709rui524-design.github.io/'
def put(p, t):
    with open(p, 'w', encoding='utf-8', newline='') as f: f.write(t)
if not os.path.exists('CNAME') or open('CNAME').read().strip() != DOMAIN: put('CNAME', DOMAIN)
if not os.path.exists('au-space.js'): put('au-space.js', open('.github/au-space.js', encoding='utf-8').read())
pages = glob.glob('*.html') + (['works/index.html'] if SITE == 'action-u' else [])
for p in pages + [f for f in ('sitemap.xml', 'robots.txt', 'llms.txt') if os.path.exists(f)]:
    if os.path.basename(p).startswith('google') or not os.path.exists(p): continue
    t = o = open(p, encoding='utf-8', newline='').read()
    t = t.replace(OLD + 'kagurazaka-guide/', 'https://kagurazaka-guide.com/').replace(OLD + 'action-u/', 'https://action-u.com/')
    if p.endswith('.html') and 'au-space.js' not in t and 'auInquiry' not in t and '</body>' in t:
        i = t.rindex('</body>'); t = t[:i] + TAG % ('../' * p.count('/')) + '\n' + t[i:]
    if t != o: put(p, t); print('fixed', p)
