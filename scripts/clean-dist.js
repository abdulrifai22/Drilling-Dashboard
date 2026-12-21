// Hapus installer lama di folder dist, sisakan N versi terbaru (default 2).
// Berlaku untuk "<productName>-Setup-X.Y.Z.exe(.blockmap)" dan "<productName>-Portable-X.Y.Z.exe".
// Dipanggil otomatis lewat npm "postdist" / "postdist:publish"; bisa juga manual: node scripts/clean-dist.js [jumlah]
const fs = require('fs');
const path = require('path');

const KEEP = Math.max(1, parseInt(process.argv[2], 10) || 2);
const dist = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(dist)) process.exit(0);

const re = /-(?:Setup|Portable)-(\d+)\.(\d+)\.(\d+)\.exe(?:\.blockmap)?$/;
const files = fs.readdirSync(dist).filter(f => re.test(f));
const verOf = f => re.exec(f).slice(1, 4).map(Number);
const key = v => v.join('.');
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

const versions = [...new Map(files.map(f => [key(verOf(f)), verOf(f)])).values()].sort(cmp).reverse();
const keep = new Set(versions.slice(0, KEEP).map(key));

let freed = 0, removed = 0;
for (const f of files) {
  if (keep.has(key(verOf(f)))) continue;
  const p = path.join(dist, f);
  try { freed += fs.statSync(p).size; fs.unlinkSync(p); removed++; }
  catch (e) { console.warn(`[clean-dist] gagal hapus ${f}: ${e.message}`); }
}
console.log(`[clean-dist] simpan versi: ${[...keep].join(', ') || '-'} | dihapus ${removed} file (${(freed / 1048576).toFixed(0)} MB)`);
