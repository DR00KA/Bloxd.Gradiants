function hexToRgb(hex){
  hex = hex.replace('#','');
  return {
    r: parseInt(hex.substr(0,2),16),
    g: parseInt(hex.substr(2,2),16),
    b: parseInt(hex.substr(4,2),16)
  };
}

function rgbToHex(r,g,b){
  return "#" + [r,g,b].map(x=>{
    const h = x.toString(16).padStart(2,'0');
    return h;
  }).join('');
}

function lerp(a,b,t){ return Math.round(a + (b-a)*t); }

function colorDistance(c1,c2){
  return Math.sqrt(
    (c1.r-c2.r)**2 +
    (c1.g-c2.g)**2 +
    (c1.b-c2.b)**2
  );
}

function closestBlock(rgb){
  let best = null;
  let bestD = Infinity;
  for (const [name,obj] of Object.entries(BLOCK_DATA)){
    const c = {r:obj.avg[0], g:obj.avg[1], b:obj.avg[2]};
    const d = colorDistance(rgb,c);
    if (d < bestD){
      bestD = d;
      best = obj;
    }
  }
  return best;
}

function populateSelects(){
  const s1 = document.getElementById('startBlock');
  const s2 = document.getElementById('endBlock');
  for (const name in BLOCK_DATA){
    const o1 = document.createElement('option');
    o1.value = name; o1.textContent = name;
    const o2 = o1.cloneNode(true);
    s1.appendChild(o1);
    s2.appendChild(o2);
  }
}

function getColor(selectId, colorId){
  const sel = document.getElementById(selectId).value;
  if (sel && BLOCK_DATA[sel]){
    const a = BLOCK_DATA[sel].avg;
    return {r:a[0], g:a[1], b:a[2]};
  }
  const hex = document.getElementById(colorId).value;
  return hexToRgb(hex);
}

function render(){
  const steps = parseInt(document.getElementById('steps').value,10);
  const c1 = getColor('startBlock','startColor');
  const c2 = getColor('endBlock','endColor');

  // preview gradient
  const preview = document.getElementById('preview');
  const g1 = rgbToHex(c1.r,c1.g,c1.b);
  const g2 = rgbToHex(c2.r,c2.g,c2.b);
  preview.style.background = `linear-gradient(90deg, ${g1}, ${g2})`;

  // blocks
  const container = document.getElementById('blocks');
  container.innerHTML = '';

  for (let i=0;i<steps;i++){
    const t = steps===1 ? 0 : i/(steps-1);
    const rgb = {
      r: lerp(c1.r,c2.r,t),
      g: lerp(c1.g,c2.g,t),
      b: lerp(c1.b,c2.b,t)
    };
    const blk = closestBlock(rgb);
    const div = document.createElement('div');
    div.className = 'block';
    div.style.backgroundImage = `url('${blk.path.replace(/\\/g,'/')}')`;
    container.appendChild(div);
  }
}

document.getElementById('generateBtn').addEventListener('click', render);
populateSelects();
render();
