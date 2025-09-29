// mac.js
const fs = require('fs');

const PKG = 'package.json';
const OUT = 'info.txt';

fs.readFile(PKG, 'utf-8', (err, contenidoStr) => {
  if (err) {
    console.error('❌ Error al leer package.json:', err.message);
    process.exitCode = 1;
    return;
  }

  let contenidoObj;
  try {
    contenidoObj = JSON.parse(contenidoStr);
  } catch (parseErr) {
    console.error('❌ Error al parsear package.json:', parseErr.message);
    process.exitCode = 1;
    return;
  }

  fs.stat(PKG, (errStat, stats) => {
    if (errStat) {
      console.error('❌ Error al obtener stats:', errStat.message);
      process.exitCode = 1;
      return;
    }

    const info = { contenidoStr, contenidoObj, size: stats.size };
    console.log('Objeto info (callbacks):');
    console.log(info);

    fs.writeFile(OUT, JSON.stringify(info, null, '\t'), 'utf-8', (errWrite) => {
      if (errWrite) {
        console.error('❌ Error al escribir info.txt:', errWrite.message);
        process.exitCode = 1;
        return;
      }
      console.log('✅ Archivo info.txt creado correctamente (callbacks).');
    });
  });
});
