/* Nanixss Hub · fonds animés des pages de vente
     <script src="/fond.js" data-fond="holo" defer></script>      Elite : motif à la marque, avec les reflets d'une carte brillante
     <script src="/fond.js" data-fond="etagere" defer></script>   Formation : la vraie étagère de Lucas dans la nuit, l'anneau du logo sert de loupe
   Le fond est une toile fixe placée derrière #world (les objets 3D de la page). WebGL 2 sans bibliothèque ; sans WebGL 2, le dégradé CSS reste seul.
   Zones de lecture : le fond s'assombrit tout seul derrière chaque titre et son texte, où que l'on soit dans la page.
   Animations réduites : une image fixe, redessinée au défilement. */
(() => {
  const FOND = (document.currentScript && document.currentScript.dataset.fond) || 'holo', HOLO = FOND === 'holo';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const petit = () => innerWidth <= 960;                                             // une seule colonne
  const LOW = innerWidth <= 960 || matchMedia('(pointer: coarse)').matches;           // téléphone ou tablette
  const $ = (s) => document.querySelector(s), borne = (v, a, b) => Math.min(Math.max(v, a), b), mel = (a, b, t) => a + (b - a) * t;
  const boite = (s) => { const e = $(s); return e ? e.getBoundingClientRect() : { left: 0, right: innerWidth, top: 0, bottom: innerHeight, width: innerWidth, height: innerHeight }; };

  // ---------- Où se place l'anneau selon la section : x, y, r en pixels ; a présence, b lumière du fond, q calme derrière le texte du haut ----------
  let ronde = 0;                                                                      // étape de la loupe autour de la photo
  const PLACES = HOLO ? {
    hero: (m) => m ? { x: innerWidth, y: innerHeight * .085, r: innerWidth * .27, a: .9, b: .8, q: 0 } : PLACES.phone(m),
    phone: (m) => { const r = boite('.phone'), x = r.left + r.width / 2, y = r.top + r.height / 2; return m ? { x, y, r: innerWidth * .6, a: 1, b: 1, q: 0 } : { x: x + r.width * .14, y, r: borne(innerHeight * .4, 270, 470), a: 1, b: 1, q: .9 }; },
    about: (m) => { const r = boite('.about-photo'); return { x: r.left + r.width * (m ? .5 : .28), y: r.top + r.height * .55, r: m ? innerWidth * .4 : r.width * .6, a: .85, b: .75, q: 0 }; },
    proof: () => { const r = boite('.proof-cards'); return { x: r.left + r.width / 2, y: r.top + r.height * .68, r: Math.min(r.width * .42, innerHeight * .34), a: .75, b: .72, q: 0 }; },
    pricing: (m) => { const r = boite('#elite-card'); return { x: r.left + r.width * (m ? .5 : .9), y: r.top + r.height * .52, r: m ? innerWidth * .56 : r.width * .58, a: .75, b: .7, q: 0 }; },
    devices: (m) => { const r = boite('#dev'); return { x: r.left + r.width / 2, y: r.top + r.height * .55, r: m ? innerWidth * .52 : r.width * .42, a: .75, b: .7, q: 0 }; },
    final: () => { const r = boite('#logo-slot'); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: innerHeight * .4, a: 0, b: .8, q: 0 }; },
    ailleurs: (m) => ({ x: innerWidth * 1.02, y: innerHeight * .2, r: innerHeight * (m ? .15 : .28), a: .4, b: .68, q: 0 })
  } : {
    // s : à quel point la loupe se cale sur l'objet qu'elle vise
    hero: (m) => m ? { x: innerWidth * .985, y: boite('.hero-txt').top + 2, r: innerWidth * .15, a: 1, b: .5, q: 0, s: .12 } : PLACES.phone(m),
    phone: (m) => { const r = boite('.c-stock'), R = m ? Math.min(innerWidth * .32, 200) : borne(innerWidth * .128, 130, 215);
      if (m) return { x: ronde % 2 ? r.left + R * .42 : r.right - R * .42, y: r.bottom + R * .02, r: R, a: 1, b: .95, q: 0, s: .12 };
      const p = [[r.right + R * .26, r.top + R * .05], [r.right + R * .24, r.bottom + R * .02], [r.left + R * .25, r.bottom + R * .3], [r.right + R * .24, r.bottom + R * .02]][ronde % 4];
      return { x: p[0], y: p[1], r: R, a: 1, b: .96, q: .8, s: .55 }; },
    about: (m) => { const r = boite('.about-photo'), R = m ? Math.min(innerWidth * .27, 170) : borne(innerWidth * .12, 120, 190); return m ? { x: r.left - R * .13, y: r.top + r.height * .42, r: R, a: 1, b: .5, q: 0, s: .55 } : { x: r.left - R * .25, y: r.bottom - R * .3, r: R, a: 1, b: .5, q: 0, s: .55 }; },
    pricing: (m) => { const r = boite('#elite-card'), R = borne(innerWidth * .12, 120, 190); return { x: r.right + R * .3, y: r.top + r.height * .24, r: R, a: m ? 0 : 1, b: .5, q: 0, s: .55 }; },
    devices: (m) => { const r = boite('#pages'), R = borne(innerWidth * .12, 120, 190); return { x: r.right - R * .35, y: r.top + r.height * .16, r: R, a: m ? 0 : 1, b: .5, q: 0, s: .55 }; },
    final: () => { const r = boite('#logo-slot'); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width * .46, a: 0, b: .42, q: 0, s: .55 }; },
    ailleurs: () => ({ x: innerWidth * .9, y: innerHeight * .4, r: borne(innerWidth * .1, 80, 160), a: 0, b: .42, q: 0, s: .55 })
  };
  const sections = [...document.querySelectorAll('[data-scene]')]; let milieux = [], figer = null;
  const mesurer = () => { reperer(); milieux = sections.map(s => { const r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2; }); if (figer) figer(); };
  const placer = () => {
    const m = petit(), n = sections.length - 1, vc = scrollY + innerHeight / 2, P = (i) => (PLACES[sections[i].dataset.scene] || PLACES.ailleurs)(m);
    if (n < 0 || vc <= milieux[0]) return { ...(n < 0 ? PLACES.ailleurs(m) : P(0)), j: 0 };
    if (vc >= milieux[n] || scrollY + innerHeight >= document.documentElement.scrollHeight - 4) return { ...P(n), j: n };
    let i = 0; while (i < n - 1 && vc > milieux[i + 1]) i++;
    const d = milieux[i + 1] - milieux[i]; let t = d < 1 ? 1 : (vc - milieux[i]) / d; t = t * t * (3 - 2 * t);
    const a = P(i), b = P(i + 1), o = { j: t < .5 ? i : i + 1 }; for (const k in a) o[k] = mel(a[k], b[k], t);
    // l'anneau ne traverse jamais un texte : il s'éteint sur place, puis se rallume à l'endroit suivant
    if (Math.hypot(a.x - b.x, a.y - b.y) > o.r * 2) { const p = t < .5 ? a : b; o.x = p.x; o.y = p.y; o.r = p.r; o.s = p.s; o.a = p.a * (1 - Math.pow(Math.sin(Math.PI * t), .6)); }
    return o;
  };

  // ---------- Zones de lecture ----------
  const MAXI = 8, TX = new Float32Array(MAXI * 4); let blocs = [];
  const reperer = () => { blocs = [...new Set([...document.querySelectorAll('main h1, main h2')].map(h => h.parentElement).concat([...document.querySelectorAll('.cons-line, .xd-tabs, .xd-more, .xd-foot, .car-dots, .wrap > .fine, .wrap > .note, .wrap > .nl-aide, main ~ footer')]))]; };
  const lire = () => {
    let n = 0; const vus = blocs.map(e => e.getBoundingClientRect()).filter(b => b.width > 4 && b.bottom > -120 && b.top < innerHeight + 120), ici = (b) => b.bottom > 0 && b.top < innerHeight;
    vus.sort((p, q) => ici(q) - ici(p)); for (const b of vus) { if (n >= MAXI) break; TX.set([b.left, b.top, b.right, b.bottom], n++ * 4); }
    for (; n < MAXI; n++) TX.set([-9999, -9999, -9998, -9998], n * 4); return TX;
  };

  // ---------- Dessin : ce que les deux fonds partagent ----------
  const TETE = `#version 300 es
  precision highp float; precision highp int;
  uniform vec2 uR; uniform float uD,uT; uniform vec4 uTx[8]; uniform sampler2D uA; uniform vec3 uL,uQ; uniform float uLA,uB; uniform vec2 uS; out vec4 o;
  const vec3 TQ=vec3(.012,.824,.714), TQL=vec3(.012,.922,.792), TQD=vec3(.016,.541,.514), NUIT=vec3(.0157,.0745,.102);
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float lecture(vec2 p){float m=0.;for(int i=0;i<8;i++){vec2 q=max(uTx[i].xy-p,p-uTx[i].zw);m=max(m,1.-smoothstep(0.,uR.x<900.?46.:110.,length(max(q,0.))));}return m;}
  vec3 fondNuit(vec2 p){vec2 q=p/uR;vec2 a=(q-vec2(.75,0.))*vec2(1.5,1.9),b=(q-vec2(.08,.75))*vec2(1.7,2.);return NUIT+vec3(0.,.085,.078)*exp(-dot(a,a)*1.6)+vec3(0.,.045,.045)*exp(-dot(b,b)*1.7);}
  `;

  // ---------- Holo (Elite) : un motif gaufré, avec les reflets d'une carte brillante ----------
  const FS_HOLO = TETE + `
  uniform float uSc,uW;
  float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec3 irise(float t){float a=.5+.5*sin(6.2831*t);vec3 c=mix(vec3(.010,.40,.40),TQL,a);c=mix(c,vec3(.70,1.,.96),pow(a,9.)*.85);
    c=mix(c,vec3(.10,.42,.95),pow(.5+.5*sin(6.2831*(t*1.6+.35)),4.)*.55);return mix(c,vec3(.55,.35,.95),pow(.5+.5*sin(6.2831*(t*1.6+.52)),8.)*.40);}
  void main(){
    vec2 p=vec2(gl_FragCoord.x,uR.y*uD-gl_FragCoord.y)/uD;float ca=cos(-.21),sa=sin(-.21);
    vec2 w=mat2(ca,sa,-sa,ca)*(p-.5*uR)+vec2(0.,uSc*.18),uv=w/uW;
    // motif et relief
    float ic=texture(uA,uv).r,e=1.6/uW;vec2 gr=vec2(textureLod(uA,uv+vec2(e,0.),1.4).r-textureLod(uA,uv-vec2(e,0.),1.4).r,textureLod(uA,uv+vec2(0.,e),1.4).r-textureLod(uA,uv-vec2(0.,e),1.4).r);
    vec3 n=normalize(vec3(-gr*1.5,1.));
    // chaque dessin a son angle de reflet
    vec2 g=uv*8.;float row=floor(g.y);g.x+=mod(row,2.)*.5;float ph=h12(vec2(mod(floor(g.x),8.),mod(row,8.))+3.7);
    float s=dot(p/uR.y,vec2(.86,.50)),d=s-(fract(uSc*.00042+uT*.030)*3.2-.7);
    float bande=exp(-d*d*7.)*.85+exp(-(d-.40)*(d-.40)*70.)*.6+exp(-(d+.62)*(d+.62)*30.)*.35;
    vec2 rl=(p-uL.xy)/uL.z;float rd=length(rl),calme=1.-uQ.z*(1.-smoothstep(uQ.x-uQ.y,uQ.x+uQ.y,p.x));
    float li=(bande*.62+exp(-rd*rd*.85)*uLA*.95)*uB*calme;
    float t=ph*.55+s*.75+n.x*.5+n.y*.3+uSc*.0007+uT*.035+uS.x*.5+uS.y*.3,ecl=pow(.5+.5*cos(6.2831*(ph+s*1.3+uSc*.0012+uT*.055+uS.x*.7)),5.);
    vec3 F=irise(t);
    float tr=.5+.5*sin((w.x+w.y)*2.1);vec3 base=fondNuit(p)*(.86+.05*tr)+vec3(.0,.040,.040)*li*(.6+.4*tr)+mix(vec3(0.,.10,.095),vec3(.02,.07,.14),.5+.5*sin(s*9.))*bande*.55*calme*uB;
    vec3 ton=base+vec3(.014,.085,.094)*(.22+.78*uB)*mix(.55,1.,calme),c=mix(base,mix(ton,F*(.55+.85*ecl),clamp(li*(.55+1.25*ecl),0.,1.)),ic);
    float arete=max(dot(n,normalize(vec3(-.52,-.62,.45))),0.)-.45/length(vec3(.52,.62,.45));c+=vec3(.45,1.,.93)*max(arete,0.)*(.10+.75*li)*calme;c*=1.-.5*max(dot(n.xy,vec2(.52,.62)),0.)*(.4+li);
    // dans l'anneau, le motif s'inverse : tout le fond devient brillant
    float px=1./(uL.z*uD),dans=(1.-smoothstep(1.-px,1.+px,rd))*uLA,an=atan(rl.y,rl.x),rayon=.5+.5*cos(an*2.+uSc*.004+uT*.25+uS.x*3.);
    vec3 Fi=irise(an*.159*2.+rd*.45+uSc*.0009+uT*.04+uS.x*.4);float strie=.5+.5*sin(an*90.);
    vec3 inv=mix(Fi*(.26+.62*pow(rayon,2.2)+.06*strie)*mix(1.,.72,rd),NUIT*.9+Fi*.05,ic)+vec3(.6,1.,.96)*max(arete,0.)*.55;c=mix(c,inv,dans*mix(.55,1.,calme)*.92);
    float bg=(1.-smoothstep(-px,px,abs(rd-1.)-.036))*uLA;vec3 mt=mix(TQL,TQD,.5+.5*dot(rl/max(rd,.001),normalize(vec2(.55,.83))))*(.72+.55*pow(rayon,3.));mt=mix(mt,vec3(.85,1.,.98),pow(rayon,14.)*.7);c=mix(c,mt,bg*mix(.6,1.,calme));
    c*=1.-.35*uLA*smoothstep(.10,.0,rd-1.036)*step(1.036,rd);
    float lz=lecture(p);c=mix(c,fondNuit(p)*.92+c*.10,lz*.86);c=mix(c,min(c,vec3(.06,.165,.165)),lz);c*=mix(.72,1.,smoothstep(-20.,120.,p.y));
    c+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;o=vec4(max(c,0.),1.);
  }`;
  // le motif : le N et les objets du métier, en quinconce, raccord dans les deux sens
  const motif = () => {
    const T = LOW ? 1024 : 2048, C = T / 8, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = T; g.fillStyle = '#000'; g.fillRect(0, 0, T, T); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
    const N = [[[-1.2, -.6], [-.49, .61], [.21, .61], [-.5, -.61]], [[.3, .25], [.5, .61], [1.2, .6], [.51, -.59]], [[-.3, -.29], [.2, .54], [.49, -.59], [-.18, -.59]]];
    const I = ['M3.5 4.5h8l9 9-7 7-10-9.6zM7.7 8.4h.01' /* étiquette */, 'M13.2 2.8L5 13.6h6L10.6 21 19 10.2h-6z' /* éclair */, 'M2.8 16.6v-6l3.4 1 3-3.6 3.2 3.9 6 1.6c1.7.4 2.8 1.6 2.8 3.1v0zM2.8 16.6h18.4M9.4 10.4l1.6-1.3M11 12l1.5-1.2' /* basket */,
      'M12 3l8 4.4v9.2L12 21l-8-4.4V7.4zM4 7.4l8 4.4 8-4.4M12 11.8V21' /* colis */, 'M7.2 8h9.6c2.9 0 5.2 2.6 5.2 5.6 0 1.7-1.1 2.9-2.6 2.9-1 0-1.8-.5-2.4-1.3L16 14H8l-1 1.2c-.6.8-1.4 1.3-2.4 1.3-1.5 0-2.6-1.2-2.6-2.9C2 10.6 4.3 8 7.2 8zM7.4 10v2.8M6 11.4h2.8M16 10.4h.01M17.8 12.2h.01' /* manette */].map(d => new Path2D(d));
    const dessin = (i, x, y) => { g.save(); g.translate(x, y); g.rotate(.21);
      if (i < 0) { const s = C * .205; g.lineWidth = C * .04; g.beginPath(); g.arc(0, 0, C * .355, 0, 7); g.stroke(); N.forEach((p, k) => { g.globalAlpha = k === 2 ? .72 : 1; g.beginPath(); p.forEach((q, j) => j ? g.lineTo(q[0] * s, -q[1] * s) : g.moveTo(q[0] * s, -q[1] * s)); g.closePath(); g.fill(); }); }
      else { const s = C * .62 / 24; g.scale(s, s); g.translate(-12, -12); g.lineWidth = 2.05; g.stroke(I[i]); } g.restore(); };
    let n = 0; for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const i = (q + (r >> 1)) % 2 ? n++ % I.length : -1, x = (q + .5 - (r % 2) * .5) * C, y = (r + .5) * C; dessin(i, x, y); if (x < C) dessin(i, x + T, y); }
    return c;
  };

  // ---------- Étagère (Formation) : la vraie photo dans la nuit, l'anneau du logo révèle ses couleurs ----------
  const FS_ETAGERE = TETE + `
  uniform vec4 uC; uniform float uCA,uF; uniform vec3 uU,uV,uN,uP; uniform vec2 uM,uPan;
  float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  // pixel d'écran → point du mur (pixels du mur) et distance
  vec3 plan(vec2 p){vec3 d=vec3((p-.5*uR)/uF,1.);float k=dot(uN,uP)/dot(uN,d);vec3 q=d*k-uP;return vec3(dot(q,uU)*uF,dot(q,uV)*uF,k);}
  vec4 mur(vec2 p,float col,out float k){
    vec3 w3=plan(p);k=w3.z;vec2 w=w3.xy+uPan,gx=dFdx(w),gy=dFdy(w);float m=max(length(gx),length(gy));if(m>8.){gx*=8./m;gy*=8./m;}
    // l'objet visé sort un peu de l'étagère, avec un trait turquoise
    vec2 rel=w-uC.xy;float sc=1.+.05*uCA;vec2 h=uC.zw*sc;float sd=rr(rel,h,4.),sh=uCA*(1.-smoothstep(-6.,34.,rr(rel-vec2(5.,16.),h,4.)))*.75;bool vise=sd<0.&&uCA>.001;if(vise)w=uC.xy+rel/sc;
    vec2 uv=w/uM;vec3 ton=textureGrad(uA,uv,gx/uM,gy/uM).rgb;const vec3 Y=vec3(.3,.59,.11);
    // version nuit : contraste local, pour que chaque tranche se lise même dans le noir
    float l=dot(ton,Y),lb=dot(textureGrad(uA,uv,gx*22./uM,gy*22./uM).rgb,Y);l=clamp(l*(1.-.50*l)+1.05*(l-lb),0.,1.);
    vec3 nuit=mix(mix(vec3(.010,.050,.066),vec3(.070,.300,.315),pow(l,1.15)),ton*.30,.16),res=mix(nuit*uB,ton*(vise?1.06:mix(1.,.66,uCA)),col);if(!vise)res*=1.-sh*mix(.55,1.,col);
    float trait=uCA*(1.-smoothstep(1.2,2.6,abs(sd-1.2)));res=mix(res,TQL,trait*col);
    return vec4(res,max(smoothstep(-.012,.03,uv.y)*smoothstep(1.012,.97,uv.y),max(vise?1.:0.,trait*col)));
  }
  void main(){
    vec2 p=vec2(gl_FragCoord.x,uR.y*uD-gl_FragCoord.y)/uD,rl=p-uL.xy;float R=max(uL.z,1.),d=length(rl)/R,th=.082,px=1./(R*uD);vec2 dir=rl/max(length(rl),.001);
    float k;vec4 s=mur(p,0.,k);float lampe=exp(-max(d-1.,0.)*2.1)*uLA,calme=1.-uQ.z*(1.-smoothstep(uQ.x-uQ.y,uQ.x+uQ.y,p.x));
    vec3 c=mix(fondNuit(p),s.rgb*(1.+lampe*2.1)+vec3(.0,.03,.028)*lampe*s.a,s.a*clamp(1.45-k*.62,0.,1.)*calme*(smoothstep(-40.,150.,p.y)*.45+.55)*(1.-.42*lecture(p)));
    c+=vec3(.0,.055,.05)*lampe*(1.-s.a);c*=1.-.6*uLA*smoothstep(1.42,1.,length(rl-vec2(.05,.13)*R)/R);
    float dans=(1.-smoothstep(1.-px,1.+px,d))*step(.004,uLA);
    if(dans>0.){ // verre épais : grossit au centre, se tord au bord
      float g=.80*d+.40*pow(d,7.),k2;vec4 a=mur(uL.xy+dir*g*R,1.,k2);vec3 v=mix(vec3(.022,.115,.14),a.rgb,a.a);
      if(d>.62){float e=.02*pow(d,5.),k3;vec4 b1=mur(uL.xy+dir*(g*(1.+e))*R,1.,k3),b2=mur(uL.xy+dir*(g*(1.-e))*R,1.,k3);v.r=mix(.022,b1.r,b1.a);v.b=mix(.14,b2.b,b2.a);}
      v*=1.-.55*smoothstep(.70,1.,d)*(.55+.45*dot(dir,vec2(.4,.9)));vec2 q=rl/R-vec2(-.36,-.46);
      v+=vec3(.75,1.,.96)*(smoothstep(.62,.0,length(q*vec2(.9,1.6)))*.10+smoothstep(.93,.99,d)*max(dot(dir,-uS),0.)*.35);c=mix(c,v,dans*uLA);
    }
    float hh=(d-1.-th*.5)/(th*.5),aa=px/(th*.5),bague=(1.-smoothstep(1.-aa,1.+aa,abs(hh)))*uLA;
    if(bague>0.){ // l'anneau du logo, en métal turquoise
      float hc=clamp(hh,-1.,1.);vec3 n=normalize(vec3(dir*hc,sqrt(max(1.-hc*hc,0.))+.18)),L=normalize(vec3(uS*.9,.62)),m=mix(TQL,TQD*.82,.5+.5*dot(dir,normalize(vec2(.55,.83))));
      float sp=pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),22.),sp2=pow(max(dot(normalize(vec3(-uS*.8,.5)),n),0.),9.);
      vec3 mt=(m*(.30+.85*max(dot(n,L),0.))+vec3(.85,1.,.97)*sp*.75+TQL*sp2*.22)*(1.-.45*smoothstep(.72,1.,abs(hc)));c=mix(c,mt,bague);
    }
    c+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;o=vec4(max(c,0.),1.);
  }`;
  // photo redressée (hauteur / largeur), et les piles et boîtes que la loupe peut viser : centre x, y, demi-largeur, demi-hauteur, en part de la photo
  const RATIO = 0.8354, OBJETS = [[0.148,0.2547,0.0356,0.0627],[0.2151,0.2723,0.0326,0.0481],[0.2814,0.2722,0.0336,0.0475],[0.7328,0.261,0.0326,0.0641],[0.7983,0.2661,0.0326,0.0596],[0.8617,0.2684,0.0326,0.0567],[0.3954,0.2817,0.0429,0.0512],[0.0876,0.4032,0.0438,0.0558],[0.324,0.3955,0.0245,0.0454],[0.4635,0.4227,0.0267,0.069],[0.593,0.4004,0.035,0.0479],[0.7955,0.4216,0.032,0.0373],[0.1673,0.5895,0.0339,0.0536],[0.2449,0.5889,0.0425,0.0562],[0.3074,0.5871,0.0339,0.0588],[0.4706,0.5822,0.0172,0.0464],[0.6938,0.5956,0.027,0.0719],[0.7768,0.5685,0.0354,0.0456],[0.8458,0.5633,0.0349,0.041],[0.2129,0.743,0.0503,0.0619],[0.3037,0.7174,0.0374,0.0371],[0.3764,0.7168,0.0352,0.0371],[0.4454,0.745,0.0398,0.062],[0.5552,0.7212,0.0347,0.0351],[0.6269,0.7206,0.0358,0.0351],[0.6996,0.7206,0.0358,0.0358],[0.7724,0.7227,0.0369,0.0358],[0.5541,0.9003,0.034,0.0551],[0.0619,0.7388,0.0403,0.0591],[0.42,0.9192,0.0626,0.0771],[0.9334,0.6234,0.0542,0.034]];
  const photo = () => fetch('/formation/' + (LOW ? 'etagere-fond-m.webp' : 'etagere-fond.webp')).then(r => r.ok ? r.blob() : Promise.reject(new Error('photo'))).then(b => createImageBitmap(b));

  // ---------- Toile ----------
  const cv = document.createElement('canvas'); cv.id = 'fond'; cv.className = 'gl-layer'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'z-index:0;opacity:0;transition:opacity .9s ease';
  let gl = null, u = null, tex = null, W = 0, H = 0, D = 1, q = LOW ? 1.25 : 1.5, pret = false;
  const monter = async () => {
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const image = HOLO ? motif() : await photo(), p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}')); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, HOLO ? FS_HOLO : FS_ETAGERE)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('fond : ' + gl.getProgramInfoLog(p));
    gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray()); u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); image.close && image.close();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, HOLO ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    const af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, LOW ? 4 : 8);
    gl.uniform1i(u.uA, 0); W = 0; pret = true;
  };
  const taille = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, q); if (!w || !h || (w === W && h === H && d === D)) return; W = w; H = h; D = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); mesurer(); };

  // ---------- Souris (légère inclinaison ; sur Formation, la loupe suit le curseur autour de la photo) ----------
  let mx = 0, my = 0, sx = 0, sy = 0, souris = null, geste = 0;
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; souris = { x: e.clientX, y: e.clientY, t: performance.now() }; geste = souris.t; }, { passive: true });
  addEventListener('scroll', () => { geste = performance.now(); }, { passive: true });

  // ---------- Étagère : orientation du mur et visée ----------
  const tourner = ([x, y, z], ax, ay, az) => { [y, z] = [y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)]; [x, z] = [x * Math.cos(ay) + z * Math.sin(ay), -x * Math.sin(ay) + z * Math.cos(ay)]; return [x * Math.cos(az) - y * Math.sin(az), x * Math.sin(az) + y * Math.cos(az), z]; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], P = [0, 0, 1], M = { U: P, V: P, N: P, F: 1, l: 1, h: 1, pan: [0, 0] };
  const versMur = (x, y) => { const d = [(x - W / 2) / M.F, (y - H / 2) / M.F, 1], k = dot(M.N, P) / dot(M.N, d), r = [d[0] * k, d[1] * k, d[2] * k - 1]; return [dot(r, M.U) * M.F, dot(r, M.V) * M.F]; };
  const versEcran = (a, b) => { const p = [0, 1, 2].map(i => P[i] + a / M.F * M.U[i] + b / M.F * M.V[i]); return [p[0] / p[2] * M.F + W / 2, p[1] / p[2] * M.F + H / 2]; };
  const orienter = (t) => { const m = petit(), a = [.03 - sy * .04, (m ? -.10 : -.18) + sx * .05, m ? .010 : .018]; M.F = Math.max(W, H) * (m ? 1.25 : 1.1); M.U = tourner([1, 0, 0], ...a); M.V = tourner([0, 1, 0], ...a); M.N = tourner(P, ...a);
    M.l = m ? Math.max(W * 3, H * 1.9) : Math.max(W * 1.34, H * 1.75); M.h = M.l * RATIO; const p = borne(scrollY / Math.max(document.documentElement.scrollHeight - innerHeight, 1), 0, 1);
    // en scrollant, on descend le long des planches
    M.pan = [(m ? .68 - .40 * Math.sin(p * 4.7) : .50 + .10 * Math.sin(p * 6.28)) * M.l + t * 1.6, mel(m ? .52 : .42, 1 - H / M.h * .56, p) * M.h]; };
  const viser = (x, y, cache, loin) => { // l'objet le plus proche du point visé, de préférence pas caché derrière la photo du haut
    const [a, b] = versMur(x, y), t0 = Math.floor((a + M.pan[0]) / M.l); let mieux = null, dm = loin;
    for (let t = t0 - 1; t <= t0 + 1; t++) OBJETS.forEach((o, j) => { const ou = () => [(t + o[0]) * M.l - M.pan[0], o[1] * M.h - M.pan[1], o[2] * M.l, o[3] * M.h], g = ou(), [X, Y] = versEcran(g[0], g[1]); let d = Math.hypot(X - x, Y - y);
      if (cache && X > cache.left - g[2] - 8 && X < cache.right + g[2] + 8 && Y > cache.top - g[3] * .8 && Y < cache.bottom + g[3] * .8) d += 900; if (d < dm) { dm = d; mieux = { id: t + '.' + j, ou }; } });
    return mieux || { id: '', ou: () => [a, b, 0, 0] };
  };

  // ---------- Une image ----------
  let c = null, cible = null, sorti = 0, dRonde = 0, avant = 0, debut = 0;
  const image = (now, fixe) => {
    taille(); if (!W) return; const s = placer(), dt = fixe ? 1 : Math.min((now - avant) / 1000, .05), t = fixe ? 8 : (now - debut) / 1000, k = fixe ? 1 : 1 - Math.exp(-dt * 3.3); avant = now;
    sx += (mx - sx) * Math.min(dt * 3, 1); sy += (my - sy) * Math.min(dt * 3, 1); if (!c) c = { ...s };
    let x = s.x, y = s.y, g = null;
    if (!HOLO) {
      orienter(t); if (!fixe && t - dRonde > 4.6) { dRonde = t; ronde++; }
      const v = scrollY < innerHeight * .9 ? boite('.c-stock') : null, libre = souris && !LOW && now - souris.t < 2600 && scrollY < innerHeight * .6 && souris.x > boite('.hero-txt').right - 10 && souris.y > 70; if (libre) { x = souris.x; y = souris.y; }
      if (s.a > .05) { const n = viser(x, y, v, s.r * .95), o = cible && cible.ou(), e = o && versEcran(o[0], o[1]); if (!cible || (n.id !== cible.id && Math.hypot(e[0] - x, e[1] - y) > s.r * .9)) { if (fixe || sorti < .04 || !cible) { cible = n; sorti = 0; } else sorti *= Math.exp(-dt * 16); } }
      g = cible ? cible.ou() : [0, 0, 1, 1]; const [X, Y] = cible ? versEcran(g[0], g[1]) : [x, y]; x = mel(x, X, s.s); y = mel(y, Y, s.s);
      const pose = s.a > .5 && cible && cible.id && Math.hypot(c.x - x, c.y - y) < s.r * .22 && Math.hypot(c.x - X, c.y - Y) < s.r * .62; sorti = fixe ? +!!(cible && cible.id) : sorti + (pose - sorti) * (1 - Math.exp(-dt * (pose ? 5 : 12)));
    }
    // changement de section : l'anneau s'éteint sur place avant de se rallumer plus loin
    if (!fixe && c.j !== s.j && Math.hypot(x - c.x, y - c.y) > s.r * 1.6) { c.a *= Math.exp(-dt * 13); if (c.a < .05) { c.x = x; c.y = y; c.r = s.r; c.j = s.j; cible = null; sorti = 0; } }
    else { c.j = s.j; c.x += (x - c.x) * k; c.y += (y - c.y) * k; c.r += (s.r - c.r) * k; c.a += (s.a - c.a) * k; }
    c.b += (s.b - c.b) * k; c.q += (s.q - c.q) * k;
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.uR, W, H); gl.uniform1f(u.uD, cv.width / W); gl.uniform1f(u.uT, t); gl.uniform4fv(u.uTx, lire()); gl.uniform3f(u.uL, c.x, c.y, c.r); gl.uniform1f(u.uLA, borne(c.a, 0, 1));
    const droite = petit() ? 0 : boite('.hero-txt').right;
    if (HOLO) { gl.uniform1f(u.uB, c.b); gl.uniform3f(u.uQ, droite + 10, 150, c.q); gl.uniform1f(u.uSc, scrollY); gl.uniform1f(u.uW, petit() ? 680 : borne(W * .66, 860, 1240)); gl.uniform2f(u.uS, sx, sy); }
    else { const an = -2.2 + Math.sin(t * .35) * .5 + sx * .8; gl.uniform1f(u.uB, c.b * 1.4); gl.uniform3f(u.uQ, droite + 20, 150, c.q); gl.uniform2f(u.uS, Math.cos(an), Math.sin(an)); gl.uniform4f(u.uC, g[0] + M.pan[0], g[1] + M.pan[1], g[2], g[3]); gl.uniform1f(u.uCA, sorti * borne(c.a, 0, 1));
      gl.uniform1f(u.uF, M.F); gl.uniform3f(u.uU, ...M.U); gl.uniform3f(u.uV, ...M.V); gl.uniform3f(u.uN, ...M.N); gl.uniform3f(u.uP, ...P); gl.uniform2f(u.uM, M.l, M.h); gl.uniform2f(u.uPan, ...M.pan); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // ---------- Boucle : 60 images par seconde au plus, moitié moins sur téléphone quand rien ne bouge ----------
  // Si l'appareil peine, la définition du fond baisse. Si ça n'accélère rien (écran bridé, économie d'énergie), elle remonte. Si c'est encore bien trop lent, le fond laisse la place au dégradé.
  const SEUIL = LOW ? 42 : 30; let raf = 0, passe = 0, nb = 0, somme = 0, etape = 0, repere = 0, q0 = q;
  const adapter = (dt) => {
    somme += Math.min(dt, 1000); if (++nb < 45 && (somme < 1500 || nb < 4)) return; const m = somme / nb; nb = somme = 0;
    if (etape === 1) { if (m > 75) { pret = false; cv.style.opacity = 0; } else if (m > repere * .85) { q = q0; etape = 3; } else { repere = m; q = Math.min(1, q0); etape = 2; } }
    else if (etape === 2) { if (m > Math.max(repere * 1.2, SEUIL)) q = .75; etape = 3; }
    else if (m > (etape ? Math.max(SEUIL, repere * 1.4) : SEUIL)) { repere = m; q0 = q; q = Math.min(.75, q); etape = 1; }
  };
  const boucle = (now) => {
    raf = 0; if (document.hidden || !pret) return; raf = requestAnimationFrame(boucle); if (now - debut > 1500) adapter(now - passe); passe = now;
    if (now - avant < (LOW && now - geste > 1500 ? 30 : 13)) return; image(now);
  };
  const lancer = () => { if (!pret) return; if (RM) { if (figer) figer(); return; } if (!raf) { avant = passe = performance.now(); if (!debut) debut = avant; raf = requestAnimationFrame(boucle); } };
  const demarrer = async () => {
    const monde = document.getElementById('world'); monde ? monde.before(cv) : document.body.prepend(cv);
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) { cv.remove(); return; }
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pret = false; cv.style.opacity = 0; });
    cv.addEventListener('webglcontextrestored', () => { monter().then(() => { lancer(); cv.style.opacity = 1; }).catch(() => cv.remove()); });
    addEventListener('resize', () => { if (pret) { taille(); if (figer) figer(); } }); if ('ResizeObserver' in window) new ResizeObserver(mesurer).observe(document.body);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) lancer(); });
    if (RM) { let att = 0; figer = () => { if (!att && pret) att = requestAnimationFrame(() => { att = 0; if (pret) image(performance.now(), true); }); }; let fin = 0; addEventListener('scroll', () => { figer(); clearTimeout(fin); fin = setTimeout(mesurer, 250); }, { passive: true }); }
    try { await monter(); } catch (e) { cv.remove(); console.warn(e); return; }
    mesurer(); lancer(); requestAnimationFrame(() => { cv.style.opacity = 1; });
  };
  // après l'affichage de la page, pour ne rien ralentir en haut
  const quand = () => ('requestIdleCallback' in window ? requestIdleCallback(demarrer, { timeout: 1200 }) : setTimeout(demarrer, 200));
  if (document.readyState === 'complete') quand(); else addEventListener('load', quand, { once: true });
})();
