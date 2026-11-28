import { readdirSync, statSync, readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const carpetaSVG = join(__dirname, "src/assets/iconos");

function obtenerColores(svg) {
    const colores = new Set();

    // fill="#xxxxxx"
    [...svg.matchAll(/fill="(?!none)([^"]+)"/gi)].forEach(m => {
        colores.add(m[1].toLowerCase());
    });

    // stroke="#xxxxxx"
    [...svg.matchAll(/stroke="(?!none)([^"]+)"/gi)].forEach(m => {
        colores.add(m[1].toLowerCase());
    });

    // style="fill:#000;stroke:#fff"
    [...svg.matchAll(/style="([^"]+)"/gi)].forEach(m => {

        const estilos = m[1];

        const fill = estilos.match(/fill:\s*([^;]+)/i);
        if (fill && fill[1] !== "none")
            colores.add(fill[1].toLowerCase());

        const stroke = estilos.match(/stroke:\s*([^;]+)/i);
        if (stroke && stroke[1] !== "none")
            colores.add(stroke[1].toLowerCase());

    });

    // quitamos currentColor porque no cuenta como color
    colores.delete("currentcolor");

    return [...colores];
}

function svgComplejo(svg) {

    const patrones = [
        "<linearGradient",
        "<radialGradient",
        "<pattern",
        "<mask",
        "<filter",
        "<clipPath",
        "url(#"
    ];

    return patrones.some(p => svg.includes(p));
}

function convertirSVGs(rutaCarpeta) {

    readdirSync(rutaCarpeta).forEach((archivo) => {

        const rutaArchivo = join(rutaCarpeta, archivo);

        if (statSync(rutaArchivo).isDirectory()) {
            convertirSVGs(rutaArchivo);
            return;
        }

        if (!archivo.endsWith(".svg"))
            return;

        let svg = readFileSync(rutaArchivo, "utf8");

        if (svgComplejo(svg)) {
            console.log(`⏭ ${archivo}  (SVG complejo)`);
            return;
        }

        const colores = obtenerColores(svg);

        if (colores.length > 1) {
            console.log(`🎨 ${archivo}  (${colores.length} colores distintos)`);
            return;
        }

        svg = svg.replace(
            /fill="(?!none)[^"]*"/gi,
            'fill="currentColor"'
        );

        svg = svg.replace(
            /stroke="(?!none)[^"]*"/gi,
            'stroke="currentColor"'
        );

        svg = svg.replace(
            /style="([^"]*)"/gi,
            (match, estilos) => {

                estilos = estilos.replace(
                    /fill:\s*(?!none)[^;]+/gi,
                    "fill:currentColor"
                );

                estilos = estilos.replace(
                    /stroke:\s*(?!none)[^;]+/gi,
                    "stroke:currentColor"
                );

                return `style="${estilos}"`;

            }
        );

        writeFileSync(rutaArchivo, svg);

        console.log(`✅ ${archivo}`);

    });

}

convertirSVGs(carpetaSVG);