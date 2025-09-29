
const fs = require('fs').promises;

const PKG = 'package.json';
const OUT = 'info.txt';

(async () => {
  try {

    const contenidoStr = await fs.readFile(PKG, 'utf-8');

    const contenidoObj = JSON.parse(contenidoStr);

    const stats = await fs.stat(PKG);

    const size = stats.size;

    const info = { contenidoStr, contenidoObj, size };
    console.log('Objeto info (async/await):');
    console.log(info);


    await fs.writeFile(OUT, JSON.stringify(info, null, '\t'), 'utf-8');

    console.log('Archivo info.txt creado correctamente (async/await).');
  } catch (err) {
    console.error('Ocurrió un error en mapaa.js:', err.message);
    process.exitCode = 1;
  }
})
();
