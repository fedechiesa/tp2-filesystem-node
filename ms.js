const fs = require('fs');

try {
  const contenidoStr = fs.readFileSync('package.json', 'utf-8');

  const contenidoObj = JSON.parse(contenidoStr);

  const stats = fs.statSync('package.json');
  const size = stats.size;

  const info = { contenidoStr, contenidoObj, size };

  console.log('Objeto info (modo sincrónico):');
  console.log(info);

  fs.writeFileSync('info.txt', JSON.stringify(info, null, '\t'), 'utf-8');

  console.log('✅ Archivo info.txt creado correctamente.');
} catch (err) {
  console.error('❌ Ocurrió un error en ms.js:', err.message);
  process.exitCode = 1;
}
