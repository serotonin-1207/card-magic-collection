import { directions } from './directions.js';

const PI=Math.PI, rad=PI/180;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const groups={
  deal:[.17,.26], cascade:[.21,.32], count:[.13,.24], fan:[.12,.23], pair:[.12,.18],
  clock:[.1,.24], grid:[.08,.13], mirror:[.10,.12], split:[.15,.11], code:[.11,.16],
  pinch:[.12,.1], cut:[.26,.05], glide:[.06,0], rise:[.28,0], flip:[.17,.17],
  choice:[.13,.16], math:[.08,.19], predict:[.12,.14], switch:[.14,0], transfer:[.12,0],
  through:[.07,.04], cover:[.05,.05], palm:[.08,0], vanish:[.10,.04], snap:[.14,0],
  tower:[.15,.18], roll:[.07,.07], bend:[.03,0], band:[.06,0], cup:[.16,.02],
  stack:[.23,.06], link:[.09,0], rope:[.04,0], knot:[.04,0], veil:[.14,0],
  fold:[.1,0], tear:[.11,.13], glass:[.10,0], point:[.05,.03], toss:[.27,0],
  swing:[.04,0], spin:[.04,0], balance:[.06,.12], drop:[.02,0],
};

export function direction(id) {
  const [mode, angle, note]=directions[id] || ['deal',67,''];
  const [height,stagger]=groups[mode];
  return {id,mode,angle:angle*rad,note,height,stagger};
}

export function studyDirection(key, sc) {
  const id=globalThis.TRICKS?.find(t=>t.proto3d===key)?.id;
  const d=direction(id);
  // 밑면을 보여 주는 지정 장면의 첫 시점은 보존한다.
  const first=sc.views?.[0];
  const low=['cut','glide','balance','glass','through','cup','tower','stack'].includes(d.mode);
  return {...d, view:first==='below' || first==='side' ? first :
    d.angle>1.30 && (!sc.views||sc.views.includes('top')) ? 'top' : low?'diag':first||'diag'};
}

export function handPose(mode) {
  if (['pinch','through','link','band','switch','bend','glide','point'].includes(mode)) return 'pinch';
  if (['rope','knot','veil','palm','transfer','vanish','cover'].includes(mode)) return 'fist';
  return mode==='roll'?'roll':'rest';
}

// 좌표는 화면 중심이 원점이다. 물체가 프레임 밖으로 나갈 때만 여백 안으로 들인다.
export function compose(poses,d,width,height) {
  const {mode,id,angle}=d;
  const hands=poses.filter(p=>p.item.p==='hand');
  const hand=hands[0], coin=poses.find(p=>p.item.p==='coin');
  for (const b of poses) {
    const item=b.item,p=item.p;
    const cw=b.width,ch=b.depth, sin=Math.sin(angle), cos=Math.cos(angle);
    const adjust=(x,y)=>{b.x=x;b.y=y;};
    b.roll=0;
    b.mode=mode;
    if(p==='hand') {
      const left=item.side==='L';
      // 손등을 보이는 동작은 손목의 장축을 기준으로 뒤집는다.
      if(item.palm==='down') b.rz=PI;
      if(item.palm==='front') b.rx=.46;
      if(!item.r) b.yaw=(left?-.10:.10);
      if(id==='coin-roll') {
        b.rz=PI; b.yaw=0;
        b.roll=coin?clamp((coin.x-b.x)/.084+1.5,0,3):0;
      }
      if (id==='coin-in-cloth' && b!==hand) b.yaw=b.x>0?1.14:-1.14;
      if (id==='french-drop') {
        b.yaw=left?-.22:.27;
        if(!left && b.x<0){ b.x=hand.x+.23; b.y=hand.y-.43; b.level=.47; }
      }
    }
    if (id==='coin-roll' && p==='coin' && hand) {
      b.x=hand.x+(1.5-clamp((b.x-hand.x)/.084+1.5,0,3))*.118;
      b.sx*=.72; b.sy*=.72; b.sz*=.72;
      b.y=hand.y-.255;
    }
    if(id==='aristotle-illusion' && p==='ball' && hand) {
      b.y=hand.y-.36;
      b.x=hand.x+.065+(b.x-hand.x)*.49;
      b.level=hand.level+.16;
    }
    if (p==='coin' && item.stand) b.rx=PI/2;
    if (mode==='knot' && hand && p==='hand') {
      b.yaw=PI; b.rx=.12;
      b.y=-height*.19;
    }
    if (mode==='knot' && hand && (p==='rope'||p==='ball')) {
      b.x=hand.x+.02;
      b.y=-height*.19+(p==='rope' ? .51 : .93);
      if (p==='rope') b.sx=1.34;
    }
    if (id==='paddle-move' && p==='pencil') {
      b.yaw=0; b.rx=item.r*rad; b.level=.15;
    }
    if (id==='paddle-move' && p==='band') {
      const pen=poses.find(o=>o.item.p==='pencil');
      b.rx=0; b.yaw=0; b.sz=.97; b.sy=.97; b.sx=1.7;
      b.level=pen.level; b.y=pen.y;
      b.x=item.x>54 ? -.50 : .04;
    }
    if (['standing-card','hw-standing'].includes(id) && !p && poses.some(o=>o.item.txt==='우뚝!')) {
      b.rx=PI+1.39;
      b.level=.455*b.sz;
      b.yaw=.24;
      b.y=0;
    }
    if (id==='band-jump' && p==='band' && hand) {
      b.level=.42;
      b.y=hand.y-(hand.closed ? .16:.23);
      b.x=hand.x+(item.x-50)*.014;
    }
    if (id==='rubber-coin' && p==='coin') b.rx=(item.r||0)*rad;
    if (id==='bill-balance' && p==='coin') {b.y-=.135;b.level=.19;}
    if(id==='french-drop' && p==='coin' && hand){
      if(hand.closed){
        b.x=hand.x;
        b.y=hand.y;
        if(!item.xr) b.sx=b.sy=b.sz=0;
        else b.level=hand.level+.32;
      } else {
        b.x=hand.x+.12;
        b.y=hand.y-(item.y<38 ? .495:.21);
        b.level=hand.level+.15;
      }
    }
    if (item.txt==='우뚝!') { b.x=.94; b.y=-.61; }
    if (mode==='band' && id==='band-jump' && p==='band') b.y-=.038;
    if (mode==='stack' && p==='ball') b.y+=.032;
    // 움직이는 시곗바늘은 끝점을 그대로 두고 손잡이 쪽 길이만 줄인다.
    if (id==='clock-tap' && p==='pencil') {
      const k=.64;
      b.x-=(1-k)*cw*Math.cos(b.yaw)/2;
      b.y+=(1-k)*cw*Math.sin(b.yaw)*sin/2;
      b.sx*=k; b.width*=k;
    }
    const c=Math.abs(Math.cos(b.yaw)),s=Math.abs(Math.sin(b.yaw));
    const hx=Math.min(width*.49,(b.width*c+ch*s)*.5+width*.023);
    const hy=Math.min(height*.49,(b.width*s*sin+ch*c)*.5+height*.023);
    adjust(clamp(b.x,hx-width/2,width/2-hx),clamp(b.y,hy-height/2,height/2-hy));
    b.z=(b.y+b.level*cos)/sin;
  }
  // 손이나 가로대에서 추까지 정확하게 잇는다. 각도별 원근 단축을 반영한다.
  if(mode==='swing'){
    const balls=poses.filter(o=>o.item.p==='ball');
    const cords=poses.filter(o=>o.item.p==='rope' && o.item.r);
    const bar=poses.find(o=>o.item.p==='rope' && !o.item.r);
    if(hand) {
      hand.yaw=PI;hand.closed=.84;hand.y=-height*.265;
      hand.z=(hand.y+hand.level*Math.cos(angle))/Math.sin(angle);
    }
    for(const [i,rod] of cords.entries()){
      const ball=balls[i];
      if(!ball || !(hand||bar))continue;
      if(hand) {
        ball.y+=.57;
        ball.z=(ball.y+ball.level*Math.cos(angle))/Math.sin(angle);
      }
      const x0=hand ? hand.x : (i ? 1:-1)*.50, y0=hand ? hand.y+.14 : bar.y;
      const dx=ball.x-x0, dz=(ball.y-y0)/Math.sin(angle);
      rod.x=(x0+ball.x)*.5;
      rod.y=(y0+ball.y)*.5;
      rod.z=(rod.y+rod.level*Math.cos(angle))/Math.sin(angle);
      rod.yaw=-Math.atan2(dz,dx);
      rod.sx=Math.hypot(dx,dz)/.8;
      rod.sy=.86;rod.sz=1;
    }
  }
}

export function delayOf(d,b,i,n) {
  if(n<2 || b.item.p==='hand') return 0;
  let order=i/(n-1);
  if(d.mode==='clock') order=(Math.atan2(b.x,-b.y)+PI*2)%(PI*2)/(PI*2);
  if(d.mode==='pair') order=Math.floor(i/2)/Math.max(1,Math.floor((n-1)/2));
  if(d.mode==='mirror') order=Math.min(1,Math.abs(b.x)*.55);
  if(d.mode==='grid') order=clamp((b.y+1.4)/2.8,0,1);
  if(d.mode==='cascade'||d.mode==='fan') order=clamp(.5+b.x/4,0,1);
  return d.stagger*order;
}

// 시간은 0~1, 단위는 장면의 월드 좌표. 모든 궤적은 끝에서 원래 좌표로 수렴한다.
export function gesture(d,a,b,t,travel,flip) {
  const {mode,id}=d, p=b.item.p;
  const hand=p==='hand', arc=Math.sin(t*PI), swing=Math.sin(2*PI*t)*arc;
  let x=0,y=0,z=0,rx=0,ry=0,rz=0;
  if(hand) {
    const side=b.item.side==='L'?-1:1;
    const reach=Math.max(travel,Math.abs(a.closed-b.closed)*.68);
    x=side*.054*reach*arc;
    y=.089*arc*reach;
    z=.041*swing*reach;
    rx=.14*swing*reach;
    ry=side*.16*arc*reach;
    rz=side*.125*swing*reach;
    if (mode==='knot') { z+=.09*swing; rx+=.37*swing; }
    if (mode==='bend') ry+=.07*swing;
    if (mode==='transfer') rz+=side*.21*arc;
    if (mode==='veil') y+=.04*arc;
  } else {
    y=arc*(flip ? Math.min(.55,b.depth*.52):travel*d.height);
    if (!p) {
      if (mode==='cut') z=.14*arc*Math.sign(b.x-a.x);
      if (mode==='glide') z=.22*arc*travel;
      if (mode==='fan') { ry=.14*swing*travel; z=.075*travel*arc; }
      if (mode==='clock') { x-=b.z*.12*arc*travel;z+=b.x*.12*arc*travel; }
      if (mode==='rise' && flip) y+=.091*arc;
      if (mode==='snap') rz=.29*swing;
      if (mode==='vanish' || mode==='switch') ry=.19*swing*travel;
    }
    if (p==='note') {
      const unveil=a.item.txt!==b.item.txt || b.item.hl&&!a.item.hl;
      if (mode==='math'||mode==='code'||mode==='predict') {
        if(unveil) {rx=.31*arc; y+=.078*arc;}
      }
      if (mode==='tear') ry=.18*swing*travel;
      if (mode==='flip'&&unveil) rx=PI*2*t;
    }
    if (p==='coin') {
      if (mode==='roll'&&travel>.018) rx=PI*2*t;
      if (mode==='toss'&&travel>.02) {rx=PI*2*t;y+=.155*arc;}
      if (mode==='bend') rx=.34*swing;
      if (mode==='switch') ry=.29*swing;
      if (mode==='through') y-=.048*arc;
    }
    if (p==='die' && (a.item.v!==b.item.v || travel>.06)) {rx=PI*2*t;y+=.094*arc;}
    if (p==='cloth') {rx=.2*swing;ry=.17*arc*travel;}
    if (p==='rope') {rz=.11*swing; if(mode==='knot') ry=.29*swing;}
    if (p==='cup' && mode==='cup' && flip) y+=.1*arc;
    if (p==='glass' && mode==='glass') rz=.08*swing*travel;
    if (p==='band' && mode==='link') {rx=.66*arc;z=.06*swing;}
    if (p==='clip' && mode==='link') ry=.48*arc;
    if(id==='paddle-move' && (p==='pencil'||p==='band')) y=0;
    if (p==='pencil' && mode==='point') rx=.16*swing;
    if (p==='pencil' && id==='rubber-pencil') { ry=.26*swing;z=.161*swing; }
    if (p==='bill' && mode==='fold') rx=.42*arc;
    if (mode==='spin' && ['coin','note','clip'].includes(p)) {
      if (id==='euler-disk-coin') rz=arc*.6*Math.cos(PI*6*t);
      if (p==='coin'||id==='paper-helicopter'||id==='newton-disk') ry=PI*4*t;
    }
    if (p==='glass' && id==='bottle-flip' && travel>.01) rz=PI*2*t;
    if (p==='ball' && id==='stacked-balls' && b.item.s===1) z+=.05*arc;
    if (p==='ball' && (mode==='stack'||mode==='rope')) y+=.055*Math.abs(swing);
  }
  return {x,y,z,rx,ry,rz};
}

// 수를 정하는 동안 빈 무대 대신 관객에게 이미 알려 준 조건만 놓는다.
const setupNotes={
  'remainder-guess':'1 – 100', 'favorite-digit':'1 2 3 4 5 6 7   9',
  'repeat-1001':'582  ·  582', 'bachet-guess':'?  →  13', 'nim-21':'1  ·  2  ·  3',
  'fibonacci-sum':'3   7   …', 'weekday-2026':'2026  /  ?  /  ?', 'square-five':'□5 × □5',
  'cube-root':'n × n × n', 'phone-number':'010 – □□□□ – □□□□', 'age-thrice':'나이  →  ?',
  'calendar-column':'?\n?\n?\n?', 'square-root':'n² = ?', 'times-eleven':'□□ × 11',
  'gauss-sum':'a + … + b', 'seven-questions':'1 – 100', 'benford':'첫째 자리  1 – 9',
};
export function visualFrame(t,f){
  if(t.id==='finger-multiply'){
    const cards=f.cards.filter(c=>c.p!=='pencil').map(c=>({...c,y:c.y<40?14:c.y}));
    cards.push({id:'left0',p:'hand',side:'L',x:37,y:40,s:1.04,r:90,palm:'down'},
      {id:'right0',p:'hand',side:'R',x:63,y:46,s:1.04,r:-90,palm:'down'});
    return {...f,cards};
  }
  if(t.id==='nine-fingers'||t.id==='binary-fingers') {
    const nine=t.id==='nine-fingers';
    const folded=!f.cards.some(c=>c.id===(nine?'ob6':'ob4'));
    const cards=f.cards.filter(c=>c.p!=='pencil').map(c=>{
      if(c.txt==='왼손'||c.txt==='오른손')return {...c,y:80};
      if(c.txt==='9 × 7 = 63')return {...c,y:87};
      if(c.y<40)return {...c,y:nine?18:20};
      return c;
    });
    if(nine) cards.push({id:'left0',p:'hand',side:'L',x:31,y:51,s:1.27});
    cards.push({id:'right0',p:'hand',side:'R',x:69,y:51,s:1.27,closed:+folded});
    return {...f,cards};
  }
  if (f.cards.length || t.show[0]!==f || !setupNotes[t.id]) return f;
  const tall=t.id==='calendar-column';
  return {...f,cards:[{id:'prompt0',p:'note',x:50,y:50,pwp:tall?19:48,php:tall?67:26,txt:setupNotes[t.id]}]};
}
