import re
parts=['core','figs','c6a','c6b','c7a','c7b','c7c','c_add','app']
js='\n'.join(open(f'src/{p}.js').read() for p in parts)
assert '</script' not in js.lower()
html=open('src/shell.html').read().replace('<!--SCRIPTS-->','<script>\n'+js+'\n</script>')
open('index.html','w').write(html)
print(len(html))
