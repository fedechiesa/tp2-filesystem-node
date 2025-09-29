const fs = require('fs').promises

const PKG = 'package.json';
const OUT = 'info.txt';

fs.readFile(PKG, 'utf-8')
    .then((contenidoStr) => {
        let contenidoObj;
        try{
            contenidoObj = JSON.parse(contenidoStr)
        } catch (parsErr){
            throw new Error(`Error al parsear paackge.json ${parsErr.message}`)
        }
        return fs.stat(PKG).then((stats) => ({ contenidoStr, contenidoObj, size: stats.size}))
    })
    .then((info) => {
    console.log('objeto info (then/catch): ');
    console.log(info)
    return fs.writeFile(OUT, JSON.stringify(info, null, '\t'), 'utf-8')
})
.then(() => {
    console.log('Archivo info.txt creado correctamente (then/catch).')
})
.catch((err) => {
    console.error('Ocurrió un error en maptc.js:', err.message);
    process.exitCode = 1;
})