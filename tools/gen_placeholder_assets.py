import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "assets")
for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))
def w(name, vb, body, extra=''):
    open(os.path.join(OUT, name), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>\n')
S, HW = 250, 150
SH = '<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#6b4626" opacity=".22"/>'
def shadow(cx, cy, rx, ry): return SH.format(cx=cx, cy=cy, rx=rx, ry=ry)

wallgrad = '''<linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf3e7"/><stop offset="1" stop-color="#efe0cb"/></linearGradient>
<linearGradient id="cornerA" x1="0" x2="1"><stop offset="0" stop-color="#b98d63" stop-opacity=".28"/><stop offset=".25" stop-color="#b98d63" stop-opacity="0"/></linearGradient>
<linearGradient id="skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d6bd"/><stop offset="1" stop-color="#d9bf9e"/></linearGradient>'''

# right wall: x=0 at corner → x=250 at front-right
w('wall-right.svg', f'0 0 {S} {HW}', f'''<defs>{wallgrad}
<linearGradient id="ck" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6a96f"/><stop offset="1" stop-color="#bd8b52"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".9"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></linearGradient></defs>
<rect width="{S}" height="{HW}" fill="url(#wg)"/>
<path d="M0 10 L120 60 L150 150 L0 150 Z" fill="url(#sun)" opacity=".5"/>
<rect width="{S}" height="{HW}" fill="url(#cornerA)"/>
<rect x="0" y="{HW-8}" width="{S}" height="8" fill="url(#skirt)"/>
<!-- shelf -->
<g transform="translate(26 40)">
 <path d="M8 22 v12 q0 4 4 4 h4 v-16z M68 22 v12 q0 4 -4 4 h-4 v-16z" fill="#a87346"/>
 <rect x="0" y="18" width="78" height="6" rx="2" fill="#b98352"/><rect x="0" y="18" width="78" height="2" rx="1" fill="#dcae7c"/>
 <g><rect x="8" y="2" width="18" height="16" rx="3" fill="#f0d7a8"/><rect x="8" y="6" width="18" height="7" fill="#f2a65a"/><ellipse cx="17" cy="2.5" rx="9" ry="2" fill="#d9d9d9"/></g>
 <g><rect x="12" y="-12" width="18" height="14" rx="3" fill="#f6e3c1"/><rect x="12" y="-8" width="18" height="6" fill="#e8737a"/><ellipse cx="21" cy="-11.5" rx="9" ry="2" fill="#d9d9d9"/></g>
 <g><rect x="32" y="4" width="20" height="14" rx="3" fill="#e2eef2"/><rect x="32" y="8" width="20" height="6" fill="#7fb3c9"/><ellipse cx="42" cy="4.5" rx="10" ry="2" fill="#d9d9d9"/></g>
 <circle cx="62" cy="12" r="6" fill="#e9a8b8"/><path d="M57 10 q5 4 10 0 M58 15 q4 -6 8 -6" stroke="#f7d36b" stroke-width="1.5" fill="none"/>
</g>
<!-- cork board with photos -->
<g transform="translate(140 26)">
 <path d="M40 -10 L12 6 M40 -10 L68 6" stroke="#8a6a4a" stroke-width="1"/><circle cx="40" cy="-10" r="2" fill="#8a6a4a"/>
 <rect x="0" y="4" width="84" height="66" rx="3" fill="#8c5e36"/><rect x="4" y="8" width="76" height="58" rx="2" fill="url(#ck)"/>
 <g transform="rotate(-6 22 34)"><rect x="8" y="14" width="26" height="32" fill="#fffaf2"/><rect x="10" y="16" width="22" height="20" fill="#e9dccb"/><ellipse cx="21" cy="29" rx="8" ry="6" fill="#f2a65a"/><circle cx="21" cy="24" r="5" fill="#f5f0e8"/><circle cx="21" cy="12" r="2.4" fill="#e05252"/></g>
 <g transform="rotate(7 48 44)"><rect x="34" y="28" width="26" height="32" fill="#fffaf2"/><rect x="36" y="30" width="22" height="20" fill="#dfe8ef"/><ellipse cx="47" cy="43" rx="8" ry="5" fill="#f5f0e8"/><circle cx="44" cy="40" r="4.5" fill="#3b2a1f"/><circle cx="47" cy="26" r="2.4" fill="#4a8bd6"/></g>
 <g transform="rotate(-4 68 32)"><rect x="56" y="14" width="24" height="30" fill="#fffaf2"/><rect x="58" y="16" width="20" height="18" fill="#efe1d0"/><ellipse cx="68" cy="28" rx="7" ry="5" fill="#f2a65a"/><circle cx="68" cy="12" r="2.4" fill="#e9b949"/></g>
</g>''')

# left wall: drawn as seen (x=0 front-left → x=250 corner), mirrored into texture space
w('wall-left.svg', f'0 0 {S} {HW}', f'''<defs>{wallgrad}
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3fbe9"/><stop offset="1" stop-color="#dcefd0"/></linearGradient>
<radialGradient id="glow" cx=".55" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient>
<clipPath id="win"><rect x="70" y="24" width="100" height="84"/></clipPath>
<linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a58"/><stop offset="1" stop-color="#9c6a3e"/></linearGradient></defs>
<g transform="translate({S} 0) scale(-1 1)">
<rect width="{S}" height="{HW}" fill="url(#wg)"/>
<rect width="{S}" height="{HW}" fill="url(#cornerA)" transform="translate({S} 0) scale(-1 1)"/>
<rect x="0" y="{HW-8}" width="{S}" height="8" fill="url(#skirt)"/>
<g clip-path="url(#win)">
 <rect x="70" y="24" width="100" height="84" fill="url(#sky)"/>
 <g fill="#a9cf8c" opacity=".9"><circle cx="160" cy="34" r="22"/><circle cx="138" cy="26" r="16"/><circle cx="90" cy="96" r="20"/></g>
 <g fill="#86b86a" opacity=".85"><ellipse cx="150" cy="50" rx="10" ry="5" transform="rotate(-30 150 50)"/><ellipse cx="128" cy="44" rx="9" ry="4" transform="rotate(25 128 44)"/><ellipse cx="100" cy="80" rx="10" ry="5" transform="rotate(-20 100 80)"/><ellipse cx="160" cy="70" rx="9" ry="4" transform="rotate(30 160 70)"/></g>
 <path d="M175 18 Q140 40 118 70" stroke="#7a5a3a" stroke-width="3" fill="none"/>
 <rect x="70" y="24" width="100" height="84" fill="url(#glow)"/>
</g>
<rect x="66" y="20" width="108" height="92" rx="2" fill="none" stroke="url(#fr)" stroke-width="7"/>
<path d="M120 22 V110 M68 66 H172" stroke="url(#fr)" stroke-width="4"/>
<rect x="60" y="110" width="120" height="7" rx="2" fill="#b98352"/><rect x="60" y="110" width="120" height="2" fill="#dcae7c"/>
<path d="M73 27 l20 0 l-20 30 z" fill="#fff" opacity=".35"/>
</g>''')

# floor: S x S, (0,0) back corner
planks = ''.join(f'<rect x="0" y="{y}" width="{S}" height="25" fill="{c}"/><rect x="0" y="{y+24}" width="{S}" height="1" fill="#9b6a40" opacity=".5"/>'
                 for y, c in zip(range(0, S, 25), ['#d7a774', '#d09f6c', '#dbac7a', '#cf9b67'] * 3))
joints = ''.join(f'<rect x="{(i*83)%S}" y="{i*25}" width="1" height="25" fill="#9b6a40" opacity=".45"/>' for i in range(10))
w('floor.svg', f'0 0 {S} {S}', f'''<defs>
<radialGradient id="ao" cx="0" cy="0" r="1"><stop offset="0" stop-color="#6b4626" stop-opacity=".35"/><stop offset=".35" stop-color="#6b4626" stop-opacity="0"/></radialGradient>
<radialGradient id="light" cx=".3" cy=".75" r=".45"><stop offset="0" stop-color="#fff3d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
{planks}{joints}
<rect width="{S}" height="{S}" fill="url(#light)"/><rect width="{S}" height="{S}" fill="url(#ao)"/>
<rect width="{S}" height="4" fill="#6b4626" opacity=".12"/><rect width="4" height="{S}" fill="#6b4626" opacity=".12"/>''')

# ---------- sprites (iso 3/4 view, bottom center = floor contact) ----------
w('bed.svg', '0 0 220 110', f'''<defs><radialGradient id="k" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#fbf4ea"/><stop offset="1" stop-color="#e3d2bd"/></radialGradient>
<radialGradient id="in" cx=".5" cy=".4"><stop offset="0" stop-color="#fffaf3"/><stop offset="1" stop-color="#efe3d3"/></radialGradient></defs>
{shadow(110, 92, 104, 16)}
<path d="M6 52 Q6 100 110 100 Q214 100 214 52 Q214 20 110 20 Q6 20 6 52Z" fill="url(#k)"/>
''' + ''.join(f'<path d="M{x} {36+abs(110-x)*0.12} q4 26 0 56" stroke="#d8c4ab" stroke-width="2" fill="none" opacity=".35"/>' for x in range(20, 210, 12)) + '''
<ellipse cx="110" cy="48" rx="86" ry="24" fill="url(#in)"/><ellipse cx="110" cy="48" rx="86" ry="24" fill="none" stroke="#e2d0b9" stroke-width="3"/>''')

w('cat.svg', '0 0 190 120', '''<defs><radialGradient id="wf" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#eee3d6"/></radialGradient></defs>
<!-- curled body -->
<path d="M30 70 Q24 30 80 26 Q150 20 170 60 Q182 96 120 104 Q50 110 30 70Z" fill="url(#wf)"/>
<path d="M88 28 Q130 18 160 44 Q150 62 120 58 Q100 50 88 28Z" fill="#e88f3e"/>
<path d="M130 60 Q160 52 172 66 Q176 84 150 90 Q132 78 130 60Z" fill="#3b2a24"/>
<path d="M96 44 Q112 40 118 52 Q106 58 96 44Z" fill="#3b2a24"/>
<!-- tail wrapping front -->
<path d="M168 82 Q150 112 92 108 Q70 106 64 98" stroke="#e88f3e" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M120 108 Q100 110 86 106" stroke="#3b2a24" stroke-width="14" fill="none" stroke-linecap="round"/>
<!-- paws -->
<ellipse cx="74" cy="94" rx="14" ry="8" fill="#fffaf4"/><ellipse cx="98" cy="98" rx="12" ry="7" fill="#fffaf4"/>
<path d="M68 96 v3 M74 97 v3 M80 96 v3" stroke="#e8c8c0" stroke-width="1.5"/>
<!-- head -->
<g transform="translate(58 58)">
 <path d="M-34 -12 L-30 -46 L-8 -26 Z" fill="#e88f3e"/><path d="M26 -14 L30 -46 L6 -28 Z" fill="#3b2a24"/>
 <path d="M-28 -18 L-26 -38 L-13 -26 Z" fill="#f7c5bd"/><path d="M22 -19 L24 -38 L11 -28 Z" fill="#c98f86"/>
 <ellipse cx="-2" cy="0" rx="38" ry="31" fill="url(#wf)"/>
 <path d="M-36 -6 Q-30 -30 -4 -30 Q-10 -12 -36 -6Z" fill="#e88f3e"/>
 <path d="M10 -30 Q34 -26 36 -4 Q20 -12 10 -30Z" fill="#3b2a24"/>
 <path d="M-20 2 q6 5 12 0 M8 2 q6 5 12 0" stroke="#4a3328" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 <path d="M-3 9 h6 l-3 4z" fill="#e8858a"/><path d="M0 13 q-3 5 -7 3 M0 13 q3 5 7 3" stroke="#6b4a3a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
 <ellipse cx="-24" cy="10" rx="7" ry="4" fill="#ffb3b3" opacity=".55"/><ellipse cx="20" cy="10" rx="7" ry="4" fill="#ffb3b3" opacity=".55"/>
 <path d="M-30 12 l-20 -2 M-30 16 l-19 4 M26 12 l20 -2 M26 16 l19 4" stroke="#cbbcae" stroke-width="1"/>
</g>''')

w('fountain.svg', '0 0 120 110', f'''<defs><linearGradient id="p" x1="0" x2="1"><stop offset="0" stop-color="#e9edef"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d3dadd"/></linearGradient>
<linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c7ecfb"/><stop offset="1" stop-color="#86c8e8"/></linearGradient></defs>
{shadow(62, 98, 58, 11)}
<path d="M6 62 Q6 100 62 100 Q118 100 118 62 V56 H6Z" fill="url(#p)"/>
<ellipse cx="62" cy="56" rx="56" ry="20" fill="#f4f6f7"/><ellipse cx="62" cy="57" rx="48" ry="15" fill="url(#wt)"/>
<ellipse cx="66" cy="60" rx="16" ry="5" fill="none" stroke="#e9f8ff" stroke-width="1.5"/><ellipse cx="66" cy="60" rx="28" ry="9" fill="none" stroke="#e9f8ff" stroke-width="1" opacity=".7"/>
<path d="M28 18 Q28 6 44 6 Q60 6 60 18 V52 Q44 58 28 52Z" fill="url(#p)"/>
<path d="M52 18 Q70 14 72 24 L66 26 Q64 20 54 22Z" fill="#e4e9eb"/>
<path class="stream" d="M68 26 Q70 42 66 58" stroke="#a8dcf5" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
<path d="M34 20 v26" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/>''')

kib = ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="{c}"/>' for x, y, c in [(42,30,'#b56a3a'),(52,27,'#8a4f22'),(62,30,'#c97a45'),(72,27,'#8a4f22'),(80,31,'#b56a3a'),(48,34,'#d48c55'),(66,34,'#8a4f22'),(58,24,'#e0a06a'),(74,35,'#b56a3a')])
w('bowl.svg', '0 0 120 70', f'''<defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#ece3d7"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#ddd1c2"/></linearGradient></defs>
{shadow(60, 60, 56, 9)}
<path d="M8 32 Q12 62 60 62 Q108 62 112 32Z" fill="url(#b)"/>
<ellipse cx="60" cy="32" rx="52" ry="15" fill="#f6efe6"/><ellipse cx="60" cy="32" rx="42" ry="11" fill="#c98b5a"/>{kib}
<g fill="#c9a88e" transform="translate(60 49)"><ellipse cx="0" cy="2" rx="4" ry="3.2"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.6" cy="-5" r="1.8"/><circle cx="1.6" cy="-5" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g>''')

w('brush.svg', '0 0 150 80', f'''<defs><radialGradient id="fb" cx=".4" cy=".35"><stop offset="0" stop-color="#e9ddd0"/><stop offset="1" stop-color="#bfae9c"/></radialGradient></defs>
{shadow(75, 66, 72, 10)}
<path d="M6 48 L96 30 L144 50 L54 70Z" fill="#c99260"/><path d="M6 48 L54 70 V76 L6 54Z" fill="#a8744a"/><path d="M54 70 L144 50 V56 L54 76Z" fill="#b98352"/>
<path d="M30 50 Q34 36 58 34 Q74 34 74 44 L114 56 Q120 60 114 62 L72 52 Q66 60 44 60 Q28 58 30 50Z" fill="#9c6a3e"/>
<ellipse cx="52" cy="46" rx="20" ry="9" fill="#d7c3a8"/>''' + ''.join(f'<path d="M{36+i*4} 42 v6" stroke="#7a5a3a" stroke-width="1"/>' for i in range(8)) + '''
<circle cx="116" cy="40" r="15" fill="url(#fb)"/><path d="M104 36 q10 -6 22 2 M106 44 q10 4 20 -2" stroke="#a8988a" stroke-width="1" fill="none"/>''')

w('grass.svg', '0 0 70 100', f'''<defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#e9e0d4"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#d6cbbd"/></linearGradient></defs>
{shadow(35, 92, 32, 7)}
<g stroke-linecap="round" fill="none" stroke-width="3">''' + ''.join(f'<path d="M{18+i*4} 60 q{(i-4)*2} -24 {(i-4)*4} -{40+(i%3)*8}" stroke="{["#5fa84a","#7cc45c","#4f9a3c"][i%3]}"/>' for i in range(9)) + '''</g>
<path d="M12 56 h46 l-6 34 q-17 6 -34 0z" fill="url(#t)"/><ellipse cx="35" cy="56" rx="23" ry="6" fill="#f6efe6"/><ellipse cx="35" cy="57" rx="18" ry="4" fill="#6b4a32"/>
<ellipse cx="35" cy="92" rx="26" ry="6" fill="#e3d8ca"/>''')

w('post.svg', '0 0 90 190', f'''<defs><linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#cdb38a"/><stop offset=".5" stop-color="#ead8b5"/><stop offset="1" stop-color="#b79c72"/></linearGradient>
<radialGradient id="pl" cx=".5" cy=".4"><stop offset="0" stop-color="#e2cfae"/><stop offset="1" stop-color="#c2a67e"/></radialGradient></defs>
{shadow(45, 176, 44, 11)}
<ellipse cx="45" cy="172" rx="42" ry="13" fill="#c2a67e"/><ellipse cx="45" cy="168" rx="42" ry="13" fill="url(#pl)"/>
<rect x="31" y="28" width="28" height="140" fill="url(#r)"/>''' + ''.join(f'<path d="M31 {y} Q45 {y+5} 59 {y}" stroke="#ad9168" stroke-width="1.4" fill="none"/>' for y in range(36, 166, 7)) + '''
<ellipse cx="45" cy="28" rx="26" ry="9" fill="#c2a67e"/><ellipse cx="45" cy="25" rx="26" ry="9" fill="url(#pl)"/>''')
w('mouse.svg', '0 0 30 70', '''<path d="M15 0 V44" stroke="#8a7a6a" stroke-width="1.2"/>
<g transform="translate(15 54)"><path d="M0 -10 q-10 4 -9 12 q2 7 9 7 q7 0 9 -7 q1 -8 -9 -12z" fill="#cfc6bc"/>
<circle cx="-5" cy="-8" r="3.6" fill="#e2dad1"/><circle cx="5" cy="-8" r="3.6" fill="#e2dad1"/><circle cx="-5" cy="-8" r="1.8" fill="#f3bcbc"/><circle cx="5" cy="-8" r="1.8" fill="#f3bcbc"/>
<circle cx="-3" cy="-1" r="1.2" fill="#333"/><circle cx="3" cy="-1" r="1.2" fill="#333"/><circle cx="0" cy="3" r="1.4" fill="#e88"/>
<path d="M0 9 q6 6 1 11" stroke="#a89e94" stroke-width="1.5" fill="none"/></g>''')

w('box.svg', '0 0 120 110', f'''{shadow(60, 100, 58, 10)}
<path d="M6 34 L58 20 L114 32 L62 48Z" fill="#e2bf8e"/>
<path d="M6 34 L62 48 V104 L6 90Z" fill="#d4ac76"/><path d="M62 48 L114 32 V88 L62 104Z" fill="#c09460"/>
<path d="M34 41 L34 50 M86 40 L86 49" stroke="#f0e0c0" stroke-width="5"/>
<path d="M18 86 V64 Q18 54 26 56 L28 50 L34 58 L40 52 L42 60 Q48 60 48 70 V92Z" fill="#5a3b24"/>
<g transform="translate(84 74)" stroke="#8e6a40" stroke-width="1.2" fill="none"><rect x="-8" y="-6" width="10" height="9"/><path d="M6 -4 l4 0 M6 0 l4 0"/></g>''')

w('collar.svg', '0 0 100 70', f'''{shadow(50, 58, 46, 8)}
<ellipse cx="50" cy="36" rx="42" ry="18" fill="none" stroke="#a87e5a" stroke-width="10"/>
<ellipse cx="50" cy="36" rx="42" ry="18" fill="none" stroke="#d2b08c" stroke-width="3" stroke-dasharray="4 5"/>
<rect x="76" y="40" width="10" height="10" rx="2" fill="#8a8a8a"/>
<circle cx="50" cy="56" r="7" fill="#e9b949"/><circle cx="48" cy="54" r="2" fill="#fff6c8"/>
<rect x="58" y="50" width="26" height="12" rx="3" fill="#d9b25a"/><text x="71" y="59" text-anchor="middle" font-size="7" font-family="sans-serif" fill="#5e3818">Zhima</text>''')
print(sorted(os.listdir(OUT)))

# ---------- phase 2 state variants ----------
w('bowl-empty.svg', '0 0 120 70', f'''<defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#ece3d7"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#ddd1c2"/></linearGradient></defs>
{shadow(60, 60, 56, 9)}
<path d="M8 32 Q12 62 60 62 Q108 62 112 32Z" fill="url(#b)"/>
<ellipse cx="60" cy="32" rx="52" ry="15" fill="#f6efe6"/><ellipse cx="60" cy="33" rx="42" ry="11" fill="#e6dccf"/>
<circle cx="50" cy="35" r="2.4" fill="#b56a3a"/><circle cx="70" cy="33" r="2.2" fill="#8a4f22"/>
<g fill="#c9a88e" transform="translate(60 49)"><ellipse cx="0" cy="2" rx="4" ry="3.2"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.6" cy="-5" r="1.8"/><circle cx="1.6" cy="-5" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g>''')
w('bowl-can.svg', '0 0 120 70', f'''<defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#ece3d7"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#ddd1c2"/></linearGradient></defs>
{shadow(60, 60, 56, 9)}
<path d="M8 32 Q12 62 60 62 Q108 62 112 32Z" fill="url(#b)"/>
<ellipse cx="60" cy="32" rx="52" ry="15" fill="#f6efe6"/><ellipse cx="60" cy="32" rx="42" ry="11" fill="#e8a7a0"/>
<path d="M30 32 q15 -10 30 -4 q15 -8 30 2 q-20 8 -60 2z" fill="#f2c2b8"/><circle cx="48" cy="29" r="3" fill="#d98b80"/><circle cx="70" cy="30" r="2.6" fill="#d98b80"/>
<g fill="#c9a88e" transform="translate(60 49)"><ellipse cx="0" cy="2" rx="4" ry="3.2"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.6" cy="-5" r="1.8"/><circle cx="1.6" cy="-5" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g>''')
w('bowl-freeze.svg', '0 0 120 70', f'''<defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#ece3d7"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#ddd1c2"/></linearGradient></defs>
{shadow(60, 60, 56, 9)}
<path d="M8 32 Q12 62 60 62 Q108 62 112 32Z" fill="url(#b)"/>
<ellipse cx="60" cy="32" rx="52" ry="15" fill="#f6efe6"/><ellipse cx="60" cy="32" rx="42" ry="11" fill="#c98b5a"/>''' + ''.join(f'<rect x="{x}" y="{y}" width="9" height="7" rx="2" fill="{c}" transform="rotate({r} {x+4} {y+3})"/>' for x,y,c,r in [(34,25,'#f0d2a8',12),(46,22,'#e8c08f',-10),(58,26,'#f5dcb6',20),(70,22,'#e8c08f',-5),(80,27,'#f0d2a8',8),(50,31,'#f5dcb6',-15),(64,32,'#e8c08f',5)]) + '''
<g fill="#c9a88e" transform="translate(60 49)"><ellipse cx="0" cy="2" rx="4" ry="3.2"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.6" cy="-5" r="1.8"/><circle cx="1.6" cy="-5" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g>''')
w('grass-0.svg', '0 0 70 100', f'''<defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#e9e0d4"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#d6cbbd"/></linearGradient></defs>
{shadow(35, 92, 32, 7)}
<path d="M12 56 h46 l-6 34 q-17 6 -34 0z" fill="url(#t)"/><ellipse cx="35" cy="56" rx="23" ry="6" fill="#f6efe6"/><ellipse cx="35" cy="57" rx="18" ry="4" fill="#6b4a32"/>
<circle cx="28" cy="57" r="1.2" fill="#a07a5a"/><circle cx="40" cy="56" r="1.2" fill="#a07a5a"/><ellipse cx="35" cy="92" rx="26" ry="6" fill="#e3d8ca"/>''')
w('grass-1.svg', '0 0 70 100', f'''<defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#e9e0d4"/><stop offset=".45" stop-color="#fffaf3"/><stop offset="1" stop-color="#d6cbbd"/></linearGradient></defs>
{shadow(35, 92, 32, 7)}
<g stroke-linecap="round" fill="none" stroke-width="3">''' + ''.join(f'<path d="M{24+i*5} 58 q{(i-2)} -8 {(i-2)*2} -{10+(i%2)*6}" stroke="{["#7cc45c","#5fa84a"][i%2]}"/>' for i in range(5)) + '''</g>
<path d="M12 56 h46 l-6 34 q-17 6 -34 0z" fill="url(#t)"/><ellipse cx="35" cy="56" rx="23" ry="6" fill="#f6efe6"/><ellipse cx="35" cy="57" rx="18" ry="4" fill="#6b4a32"/>
<ellipse cx="35" cy="92" rx="26" ry="6" fill="#e3d8ca"/>''')
w('cat-awake.svg', '0 0 190 120', open(os.path.join(OUT, 'cat.svg')).read().split('>', 1)[1].rsplit('</svg>', 1)[0]
  .replace('<path d="M-20 2 q6 5 12 0 M8 2 q6 5 12 0" stroke="#4a3328" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
           '<ellipse cx="-14" cy="0" rx="6" ry="7" fill="#3b2a1f"/><ellipse cx="14" cy="0" rx="6" ry="7" fill="#3b2a1f"/><circle cx="-12" cy="-3" r="2.2" fill="#fff"/><circle cx="16" cy="-3" r="2.2" fill="#fff"/><ellipse cx="-14" cy="1" rx="4" ry="5" fill="#6b8f3a" opacity=".35"/><ellipse cx="14" cy="1" rx="4" ry="5" fill="#6b8f3a" opacity=".35"/>'))
w('hat.svg', '0 0 60 44', '''<path d="M6 36 Q30 46 54 36 Q52 28 30 28 Q8 28 6 36Z" fill="#e88fa0"/>
<path d="M12 32 Q14 6 30 4 Q46 6 48 32 Q30 36 12 32Z" fill="#f4a8b6"/><path d="M16 26 Q30 30 44 26" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="2 3" opacity=".8"/>
<circle cx="30" cy="5" r="5" fill="#fff3f5"/>''')
w('heart.svg', '0 0 24 22', '<path d="M12 21 C4 15 0 11 0 6.5 C0 3 2.7 0 6.2 0 C8.6 0 10.6 1.4 12 3.4 C13.4 1.4 15.4 0 17.8 0 C21.3 0 24 3 24 6.5 C24 11 20 15 12 21Z" fill="#f06b7f"/><path d="M5 4 q-2 1 -2 4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>')
print('variants ok')
