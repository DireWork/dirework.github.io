(() => {
  "use strict";

  const ink = "#25271f";
  const paper = "#f7f5eb";
  const sage = "#b7bc91";
  const stone = "#dddec9";
  const gold = "#d6b66a";
  const radius = 1800;
  const stationSpacing = 640;
  const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const use = (id, x, y, scale = 1) =>
    `<use href="#cw-${id}" transform="translate(${x} ${y}) scale(${scale})"/>`;

  // Drawn in local coordinates with each object's base resting on y=0.
  const windowRows = (columns, rows, x, y, dx, dy) => repeat(rows, row =>
    repeat(columns, col => use("window", x + col * dx, y + row * dy)));

  const campus = `
    <path d="M-104 0v-52l29-21 137 2 38 14v57Z" fill="${stone}"/>
    <path d="M-104-52l25-22 146 1 32 15-158 8Z" fill="${sage}"/>
    <path d="M-81-65l143-1m-150 6 150-1m-156 6 150-1" stroke-width=".75"/>
    <path d="M-103-52h169v52h-169z" fill="${paper}"/>
    <path d="M66-52l34-5v57H66Z" fill="url(#cw-shade)"/>
    <path d="M-104-49H66m-171 33H66m-171 10H66m8-47v47m10-49v47m9-49v47" stroke-width="1"/>
    ${windowRows(10, 1, -92, -44, 15, 0)}
    ${windowRows(10, 1, -92, -25, 15, 0)}
    <path d="M-46-48v-27l28-15 33 12v32Z" fill="${paper}"/>
    <path d="M-11-83v-32h33v39l-15 8Z" fill="${paper}"/>
    <path d="M11-114l11-1v38l-11 5Z" fill="url(#cw-shade)"/>
    <path d="M-15-114l5-4v-5q1-12 9-16l4-9 3 10q8 6 9 15v4l10 3-10 4Z" fill="${sage}"/>
    <path d="M4-149v-8m-1 35q-2-9 2-17m-11 15q1-9 7-14m-12 19h27m-30 5h32" fill="none" stroke-width="1"/>
    <circle cx="0" cy="-102" r="6.8" fill="${stone}"/><path d="M0-107v5l3 2" fill="none" stroke-width="1.2"/>
    <path d="M-48-63l26-19 35 17-3 5-30-13-26 16Z" fill="${paper}"/>
    <path d="M-50-53l30-19 38 16 1 5-38-11-29 14Z" fill="${stone}"/>
    <path d="M-44-51h59v48h-59z" fill="${paper}"/>
    <path d="M-40-49h52m-51 4h50m-43 42v-11a5 5 0 0 1 10 0v11m6 0v-11a5 5 0 0 1 10 0v11m4 0v-11a5 5 0 0 1 10 0v11" fill="${ink}"/>
    ${repeat(4, i => `<path d="M${-42 + 16*i}-45h5l-1 38h-3Z" fill="${stone}"/>`)}
    <path d="M-48-5h64l4 4h-72zM-106-1H99" fill="${paper}"/>
  `;
  const epam = `
    <path d="M-77-3v-93l97-8 49 17v84Z" fill="${paper}"/>
    <path d="M20-104l49 17v84H20Z" fill="${sage}"/>
    <path d="M-79-96l22-12 80-7 48 24-2 5-49-16-98 9Z" fill="${stone}"/>
    <path d="M-44-106v-9l39-4 12 6v8Zm0-9 12 5 39-3m-39 3v6" fill="${paper}"/>
    <path d="M14-111v-26m-8 9 16-2m-13-2 12-1" fill="none" stroke-width="1"/>
    ${repeat(4, i => {
      const y = -85 + i * 18;
      return `<path d="M-70 ${y}l85-7v10l-85 6Z" fill="${stone}"/>
        <path d="M26 ${y-5}l36 12v8L26 ${y+4}Z" fill="url(#cw-shade)"/>
        ${repeat(8, n => `<path d="M${-63 + n*10} ${y-n*.8}v8" stroke-width=".9"/>`)}`;
    })}
    <path d="M-83-4h110l44 1m-145 5h140" stroke-width="2.5"/>
  `;
  const intex = `
    <path d="M-101-2v-60l29-22v20l30-23v18l33-24 29 10v78Z" fill="${paper}"/>
    <path d="M-101-62l29-22v7l-24 19Zm30-3 29-22v7l-24 20Zm31-4 31-24v8l-29 21Z" fill="${sage}"/>
    <path d="M-100-55H4v7h-104Z" fill="${stone}"/>
    ${repeat(5, i => `<path d="M${-92+i*18}-13v-22a6.5 6.5 0 0 1 13 0v22Z" fill="${sage}"/><path d="M${-85.5+i*18}-40v27m-6-15h12" stroke-width="1"/>`)}
    <path d="M4-2v-91l45-6 28 16v81Z" fill="${paper}"/>
    <path d="M49-99l28 16v81H49Z" fill="url(#cw-shade)"/>
    <path d="M1-92l1-6 48-6 31 16-2 6-29-14Z" fill="${stone}"/>
    ${windowRows(3, 3, 11, -80, 11, 18)}
    <path d="M14-1v-21h24v21m-12-19v18m32-84v77m11-70v70" fill="none"/>
    <path d="M-62-79l1-36h7l3 34m-12-34v-4h11v4Z" fill="${stone}"/>
    <path d="M-92-9h12m10-34h7m1 37h10m3-39h8m7 39h9m11-38h9m-84-5h6" stroke-width="1" opacity=".7"/>
  `;
  const fintech = `
    <path d="M-75-1v-67l34-6 20 9v64Z" fill="${stone}"/>
    ${windowRows(3, 3, -67, -59, 11, 17)}
    <path d="M-37-2v-100l10-2v-20l15-3v-20l41-7 23 14v17l11 6v19l8 5v91Z" fill="${paper}"/>
    <path d="M29-154l23 14v17l11 6v19l8 5v91H29Z" fill="url(#cw-shade)"/>
    <path d="M6-150v-12l19-4 10 5v10m-15-15v-19m-2 7h5" fill="${stone}"/>
    ${repeat(4, i => `<path d="M${-11+i*10} ${-137-i*1.6}v97m3-98v97" stroke-width="1.6"/>`)}
    <path d="M-27-119v94m5-95v94m-10-69v71m70-111v114m7-111v110m9-88v80m8-67v64" fill="none"/>
    <path d="M-39-5v-15l29-6 15 1 26 10v12Z" fill="${stone}"/>
    <path d="M-14-2v-13q5-10 11-2v15m7-1v-14q5-8 10 2v12" fill="${ink}"/>
    <path d="M55-2v-47l29-2 18 9v40Z" fill="${paper}"/>
    <path d="M84-51l18 9v40H84Z" fill="${stone}"/>
    ${windowRows(2, 2, 62, -40, 10, 16)}
    <path d="M-77-1h181" stroke-width="2.5"/>
  `;

  // Each facade has an open ground-floor section. The furnishings are behind the
  // walker, while the masonry, door leaves and projecting sill are in front.
  const buildings = [
    {
      id: "campus", scale: 1.64, top: 157,
      opening: "M-26 3V-32a26 26 0 0 1 52 0V3Z",
      rightWindow: "M44-7v-29a12 12 0 0 1 24 0v29Z",
      base: [-106, 115], wing: "M94-58l6 1 15 7V0H94Z",
      surround: `<path d="M-39 0v-48l38-19 38 19v48Z" fill="${paper}"/>
        <path d="M-42-48l41-23 42 23-3 5-39-19-38 19Z" fill="${stone}"/>
        <path d="M-31-1v-31a31 31 0 0 1 62 0v31" fill="url(#cw-shade)"/>
        <path d="M-39-39h8v4h-8zm70 0h8v4h-8zM-35-32v27m69-27v27" fill="${stone}"/>
        <path d="M-4-63h8l-1 7h-5z" fill="${paper}"/>`,
      room: `<path d="M-23-38h43v27h-43z" fill="#d2c8a9"/>
        <path d="M-19-35h35v19h-35z" fill="#8c9a83"/>
        <path d="M-16-30h12m4 0h9m-24 4h6m2 0h7" stroke="${paper}" stroke-width="1"/>
        <path d="M-24-11h16v3h-16zm2 3v6m12-6v6" fill="${sage}"/>`,
      front: `<path d="M-27-33l6 3v30h-6Z" fill="url(#cw-shade)"/>
        <path d="M25-32l-4 5v27h4z" fill="${stone}"/>
        <path d="M-36 0h10m52 0h11m-67 3h62" stroke-width="1.5"/>`
    },
    {
      id: "epam", scale: 1.86, top: 137,
      opening: "M-29 3v-53l55-4V3Z",
      rightWindow: "M39-8v-39l24 8v31Z",
      base: [-83, 87], wing: "M64-89l5 2 18 7v77H64Z",
      surround: `<path d="M-36-54l65-5 5 4v55h-70Z" fill="${stone}"/>
        <path d="M-41-53l66-6 15 4-2 4-72 7-7-3Z" fill="${paper}"/>
        <path d="M-35-48l66-6m-65 9 63-5" stroke-width=".8"/>`,
      room: `<path d="M-22-40l43-4v24l-43 4Z" fill="#b4c3b4"/>
        <path d="M-9-40v22M5-42v23m-25-10 38-4" stroke="#667668" stroke-width=".9"/>
        <path d="M10-7h14v-7H10zm2 0v6m9-6v6m-9-16h10v6H12z" fill="${stone}"/>
        <path d="M-23-9v-12h6v12m-5-12-2-8m3 8 4-10" fill="${sage}"/>`,
      front: `<path d="M-29-49l5 4v44h-5z" fill="url(#cw-shade)"/>
        <path d="M26-53l-5 5v48l5-1z" fill="${paper}"/>
        <path d="M-24-43l5 3v34l-5 4z" fill="#c2d0bd" fill-opacity=".72"/>
        <path d="M-23-20l2 1m46 20h6" stroke-width="1.2"/>`
    },
    {
      id: "intex", scale: 1.83, top: 119,
      opening: "M-30 3v-45q27-24 57-4V3Z",
      rightWindow: "M50-8v-39l24 12v27Z",
      base: [-102, 95], wing: "M74-85l5 1 16 9v74H74Z",
      surround: `<path d="M-39-1v-46q37-28 75-6v52Z" fill="${stone}"/>
        <path d="M-35-44q32-26 66-6l1 7q-31-20-64 4Z" fill="url(#cw-shade)"/>
        <path d="M-27-51l2 5m7-10 2 6m8-9 1 5m9-6v5m9-4-1 6m10-4-2 6m10-3-3 5" stroke-width=".9"/>
        <path d="M-38-31h7m-5 9h5m61-12h5m-6 13h8m-73 9h6" stroke-width=".95"/>`,
      room: `<path d="M-24-43q20-10 44-5v9l-44 4z" fill="#a5b294"/>
        <path d="M-20-41v5m12-9v9m12-10v9m10-11v10" stroke-width="1"/>
        <path d="M-22-30h7v19h-7zM14-31h9v21h-9z" fill="${sage}"/>
        <path d="M15-28h6m-6 4h5m-5 4h5m-5 4h5" stroke-width=".8"/>
        <path d="M-20-31v-4h30v7" fill="none" stroke="#89886f"/>`,
      front: `<path d="M-30-42l8 3v39h-8z" fill="url(#cw-shade)"/>
        <path d="M-27-37v31m2-30v30m52-38-5 5v40h5Z" fill="${stone}" stroke-width="1"/>
        <path d="M-37 0h15m46 1h13"/>`
    },
    {
      id: "fintech", scale: 1.52, top: 185,
      opening: "M-27 3v-55l7-1v-8l13-9 18 2 13 8v9l4 2V3Z",
      rightWindow: "M60-7v-35l25-2v37Z",
      base: [-78, 118], wing: "M98-44l4 2 16 6v35H98Z",
      surround: `<path d="M-36 0v-58l5-1v-11l21-12 26 3 19 10v12l5 2v55Z" fill="${stone}"/>
        <path d="M-33 0v-56l6-1v-10l18-11 24 3 15 8v11l5 2v54Z" fill="url(#cw-shade)"/>
        <path d="M-30 0v-54l6-1v-9l16-10 21 3 14 8v10l5 2v51Z" fill="${paper}"/>
        <path d="M-8-80v7m4-6v6m4-5v6m4-5v5" stroke-width="1"/>`,
      room: `<path d="M-20-48l14-10 22 4v31l-36 1z" fill="#b3bfad"/>
        <path d="M-15-47v22m9-29v29m9-28v28m9-26v26m-29-11 29-2" stroke="#798977" stroke-width="1"/>
        <path d="M-23-16l12-3 5 3v9h-17z" fill="#a9af8a"/>
        <path d="M13-7h9v-10h-9zm1-12 2-9m2 9 3-7" fill="${sage}"/>`,
      front: `<path d="M-27-51l5 4v47h-5z" fill="url(#cw-shade)"/>
        <path d="M27-49l-5 5v44h5z" fill="${stone}"/>
        <path d="M-34-38l3-1v11l-3 1zm64-1 3 1v11l-3-1Z" fill="${gold}"/>
        <path d="M-32 1h9m46 0h12" stroke-width="2"/>`
    }
  ];

  const shopfronts = buildings.map(({id, scale, base, wing, opening, rightWindow, surround, room, front}) => {
    const [left, right] = base;
    const groundRadius = radius / scale;
    // The top of the plinth is level; its foot follows the planet under both corners.
    const groundY = x => 1.5 + groundRadius - Math.sqrt(groundRadius ** 2 - x ** 2);
    const plinth = `M${left} -4H${right}V${groundY(right)}A${groundRadius} ${groundRadius} 0 0 0 ${left} ${groundY(left)}Z`;
    return `
    <clipPath id="cw-facade-${id}" clipPathUnits="userSpaceOnUse">
      <path clip-rule="evenodd" d="M-122-200h244V5h-244Z ${opening} ${rightWindow}"/>
    </clipPath>
    <clipPath id="cw-room-${id}"><path d="${opening} ${rightWindow}"/></clipPath>
    <g id="cw-room-art-${id}" clip-path="url(#cw-room-${id})">
      <rect x="-110" y="-75" width="220" height="80" fill="#d7cdb1" stroke="none"/>
      <path d="M-105-65l83 17 2 34-85 12z" fill="url(#cw-shade)"/>
      <path d="M102-65L21-50v36l81 13Z" fill="#b9b499"/>
      <path d="M-104 1l84-15h41l81 15Z" fill="#d9d4b8"/>
      <path d="M-8-13l-18 15m30-15 13 15m-38-7h44" fill="none" stroke="#aba58a" stroke-width=".8"/>
      ${room}
    </g>
    <g id="cw-front-${id}">
      <path d="${plinth}" fill="${stone}" stroke="#777b66" stroke-width=".95"/>
      <g clip-path="url(#cw-facade-${id})"><path d="${wing}" fill="url(#cw-shade)"/><use href="#cw-${id}"/>${surround}</g>
      <path d="${opening}" stroke-width="1.45" fill="none"/>
      <path d="${rightWindow}" stroke-width="1.6" fill="none"/>${front}
    </g>
    <g id="cw-view-${id}"><use href="#cw-room-art-${id}"/><use href="#cw-front-${id}"/></g>`;
  }).join("");

  const definitions = `<defs>
    <pattern id="cw-shade" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
      <rect width="4.5" height="4.5" fill="${stone}" stroke="none"/>
      <path d="M-1 1l2-2m-1 5 5-5m-1 6 2-2" stroke="#828571" stroke-width=".65"/>
    </pattern>
    <g id="cw-window"><path d="M0 10V1l6-.7V10Z" fill="${sage}" stroke-width="1.1"/><path d="M3 1v9M0 5h6m-7 6h8" stroke-width=".7"/></g>
    <g id="cw-campus">${campus}</g><g id="cw-epam">${epam}</g><g id="cw-intex">${intex}</g><g id="cw-fintech">${fintech}</g>
    ${shopfronts}
    <g id="cw-poplar">
      <path d="M-3-7q-14-6-10-26-5-13 3-27-1-15 7-24 1-13 6-18 5 15 5 25 8 10 6 20 8 15 3 25 3 20-10 25Z" fill="${sage}"/>
      <path d="M0-1q5-30 1-81M2-27l-9-9m10-4 8-11m-9-5-6-9m7-2 4-9" fill="none"/>
      <path d="M-9-34l1-5m-2-3 1-4m17 14 2-5m-5-31 1-4" stroke-width=".8"/>
    </g>
    <g id="cw-tree">
      <path d="M-29-32q-13-3-12-16-8-10 3-20-2-11 11-15 2-14 15-12 9-14 19-4 14-7 22 6 14 0 15 15 11 8 4 20 5 12-8 18-3 12-17 10-10 8-21-1-22 5-31-1Z" fill="${stone}"/>
      <path d="M-15-35q-16-3-18-12m53 13q10-2 12-11m-62-9q1-6 7-7m4-18 5-3m34 9q6 1 7 6" fill="none" stroke-width="1"/>
      <path d="M-4-1l4-36-14-15 16 11 7-22-3 29 16-11L6-28 3-1Z" fill="${paper}"/>
      <path d="M-9-2q8-1 17 1" fill="none"/>
    </g>
    <g id="cw-lamp">
      <path d="M-4-1h8l-2-4-1-40h-2l-1 40Z" fill="${ink}"/>
      <path d="M-4-46l-3-11 7-4 7 4-3 11Z" fill="${gold}"/><path d="M-7-57H7m-7-4v-3m-1 8 1 9" fill="none" stroke-width="1"/>
    </g>
    <g id="cw-bench"><path d="M-19-13h36v5h-36zm-2 6h41v3h-41Z" fill="${sage}"/><path d="M-15-4l-2 5m31-5 2 5m-30-13v5m27-5v5" fill="none"/></g>
    <g id="cw-grass"><path d="M-7 0l-2-5m7 5-1-8m4 8 2-6m2 6 4-3" fill="none" stroke-width="1.1"/></g>
    <g id="cw-gazebo">
      <path d="M-41-34l39-31 42 29-4 5-75 1Z" fill="${sage}"/>
      <path d="M-41-34l77-1M-2-64l-16 30m16-30 22 29m-22-30v-6m-35 42v25m8-25v25m49-25v25m11-25v25" fill="none"/>
      <path d="M-42-5h82v5h-82z" fill="${stone}"/><path d="M-29-14H20m-49 4H20" fill="none"/>
    </g>
    <g id="cw-cloud" stroke-width="1.25" fill="none"><path d="M-37 0h62m-45-4q2-9 11-7 5-13 17-10 9 1 12 11 8-4 14 5h10M-44 4h14m57-2h10"/></g>
    <g id="cw-bird" fill="none" stroke-width="1.6"><path d="M-7 0q5-2 7 3 1-6 7-7"/></g>
    <g id="cw-sun">
      <circle r="24" fill="${gold}" stroke-width="1.5"/>
      <path d="M-22 4h15m-14 4h21m-19 4h19m-15 4h17m-11 4H1" stroke="#8f793f" stroke-width=".75"/>
    </g>
    <clipPath id="cw-earth-clip"><circle cy="${radius}" r="${radius}"/></clipPath>
    </defs>`;

  const scenery = [
    [-917, "tree", .91], [-847, "poplar", .88], [-750, "lamp", .9], [-705, "bench", 1],
    [-596, "tree", 1.12], [-521, "poplar", .79], [-441, "gazebo", 1.27],
    [-352, "poplar", .82], [-288, "tree", .95], [-247, "grass", .8], [-207, "lamp", .95],
    [205, "grass", .8], [245, "poplar", 1.03], [291, "tree", .85], [356, "bench", 1.03],
    [412, "lamp", .97], [473, "grass", .75], [814, "poplar", .87], [859, "tree", .98],
    [925, "grass", .95], [977, "lamp", .97], [1030, "bench", 1.08],
    [1462, "poplar", .97], [1527, "tree", 1.06], [1603, "bench", .98],
    [1655, "lamp", .97], [1723, "grass", .76], [1756, "poplar", .73],
    [2119, "tree", .92], [2183, "poplar", .9], [2254, "lamp", .91],
    [2302, "bench", 1.05], [2425, "tree", 1.07], [2480, "poplar", .78],
    [2603, "gazebo", 1.1], [2723, "tree", .89]
  ];

  const onSurface = (place, id, scale) =>
    `<g transform="rotate(${place / radius * 180 / Math.PI} 0 ${radius})">${use(id, 0, 0, scale)}</g>`;
  const buildingLayer = layer => buildings.map(({id, scale}, i) =>
    onSurface(i * stationSpacing, layer + id, scale)).join("");

  // Coastlines are engraved into the globe and rotate with the streets above.
  const coasts = [
    "M-197 62l18-6 14 2 16-9 17 1 9-8 18 5 12-5 18 4 12-1 7 6-6 8 11 3 12-3 10 6-3 10 8 6-6 8-14 1-9 8-17 1-6 10-14 1-3 9 7 7-4 15-11-3-7-10-12-4-4-13-10-3-9-12-10 1-8-7-13 2-9-7-12-1-2-6 7-5-11-3-9 1-3-7Z",
    "M-95 134l12-3 12 8 17 2 5 7 21 5 9 14-6 12 5 5-13 10-5 15-11 9-6 18-13 12-8-3 1-20-6-6 4-13-7-9 1-13-10-5-8-16 7-15Z",
    "M-12 43l9-7 21 1 12-4 10 6-5 7-12 3-6 6-16 4-7-5 7-5Z",
    "M47 64l9-9 10 4 9-6-3-11 10-7 8 2 1 12 7-2 9-11 14 2 12-7 17 4 12-9 13 1 7-7 22 4 13-7 21 6 9-1 11 8 16-5 6 12 15 2 7 11-10 8-13-1-4 7-13 3-5 9-13 3-3 10-15 2-8 13-7-6 2-12-10-2-5 9-14-4-4 8-5 14-9-9-4-15-9 3-9-7-9 4-10-7-15 1-6-8-11-2-13 4-5-7 3-8-8-2Z",
    "M57 83l13-4 15 6 16-1 4 9 12 4 4 13 11 0-3 9-11 14-5 19-10 12-8 3-9-10-1-14-7-7 3-12-5-7-16 2-11-6-1-10Z",
    "M183 150l12-7 10 2 10-12 7 3 4 13 9 4 2 15-12 7-17-1-9-4-12 4-10-7Z"
  ];

  const globeArt = repeat(8, i => {
    const angle = -51 + i * 19;
    return `<g transform="rotate(${angle} 0 ${radius})"><g transform="translate(-30 1) scale(1.19 1.03)" fill="#d2d5b9" stroke="#a3a88d" stroke-width="1.05">${coasts.map(d => `<path d="${d}"/>`).join("")}</g></g>`;
  });
  const grid = `<g fill="none" stroke="#92967c" stroke-width=".9" opacity=".56">
    ${repeat(12, i => `<ellipse cy="${radius}" rx="${radius - i*148}" ry="${radius}" transform="rotate(-17 0 ${radius})"/>`)}
    ${repeat(7, i => `<path d="M-1800 ${340+i*100}Q0 ${-285+i*81} 1800 ${385+i*98}"/>`)}
    </g>`;
  const rim = repeat(340, i => {
    const angle = -65 + i * .48;
    return `<path transform="rotate(${angle} 0 ${radius})" d="M0 2l-1 ${i % 5 === 0 ? 6 : 3}" />`;
  });

  const atmosphere = `<style>
    #world .cw-cloud-drift { animation: cw-cloud-drift 23s ease-in-out infinite alternate; }
    #world .cw-cloud-drift:nth-child(even) { animation-duration: 31s; animation-delay: -12s; }
    #world .cw-flight { animation: cw-flight 12s ease-in-out infinite alternate; }
    #world .cw-flight-late { animation-duration: 16s; animation-delay: -9s; }
    #world .cw-sunlight { animation: cw-sunlight 7s ease-in-out infinite alternate; }
    @keyframes cw-cloud-drift { from { transform: translateX(-8px); } to { transform: translateX(14px); } }
    @keyframes cw-flight { from { transform: translate(-13px,3px); } 55% { transform: translate(3px,-5px); } to { transform: translate(20px,-2px); } }
    @keyframes cw-sunlight { from { opacity: .16; } to { opacity: .46; } }
    @media (prefers-reduced-motion: reduce) {
      #world .cw-cloud-drift, #world .cw-flight, #world .cw-sunlight { animation: none; }
    }
    </style>`;

  const cloudBank = [
    [6, 48, .72], [18, 56, 1.11], [28, 37, .82], [36, 54, .58],
    [68, 34, .77], [77, 50, 1.24], [89, 39, .87], [98, 56, .64]
  ].map(([x, y, scale]) => `<g class="cw-cloud-drift"><use href="#cw-cloud" x="${x / scale}%" y="${y / scale}%" transform="scale(${scale})"/></g>`).join("");
  const sunlight = `<g id="cw-sun-halo" fill="none" stroke="#b09855" stroke-width=".9">
    ${repeat(20, i => `<path d="M0-29v-${i % 3 === 0 ? 6 : 3}" transform="rotate(${i * 18})"/>`)}
    </g>`;

  let svg, streets, facades, globe, traveler, rearLeg, frontLeg, rearArm, frontArm, forearm, torso;
  let current = 0, width = 900, height = 600, horizon = 468, screenScale = 1;

  function getCareerLabelAnchors() {
    return buildings.map(({scale, top}, i) => {
      const radians = (i - current) * stationSpacing / radius;
      const roofRadius = radius + top * scale + 12 / screenScale;
      return {
        x: (width / 2 + roofRadius * Math.sin(radians)) * screenScale,
        y: (horizon + radius - roofRadius * Math.cos(radians)) * screenScale,
        angle: radians * 180 / Math.PI
      };
    });
  }

  function drawCareerWorld(progress = 0) {
    current = Math.max(0, Math.min(3, Number(progress) || 0));
    if (!svg) return;
    const distance = current * stationSpacing;
    const rotation = -distance / radius * 180 / Math.PI;
    const midX = width * .5;
    const surface = `translate(${midX} ${horizon})`;
    globe.setAttribute("transform", surface);
    globe.querySelector(".cw-continents").setAttribute("transform", `rotate(${rotation} 0 ${radius})`);
    const streetTransform = `${surface} rotate(${rotation} 0 ${radius})`;
    streets.setAttribute("transform", streetTransform);
    facades.setAttribute("transform", streetTransform);
    const station = Math.round(current);
    const localX = (current - station) * stationSpacing / buildings[station].scale;
    // Cross the facade plane in the clear middle of the doorway. Until then
    // the walker passes in front of the left wall. Beyond the door the solid
    // masonry occludes him, and only the right-hand window reveals the room.
    const insideLayer = localX >= -4;
    if (insideLayer && traveler.nextElementSibling !== facades) svg.insertBefore(traveler, facades);
    if (!insideLayer && facades.nextElementSibling !== traveler) svg.append(traveler);
    const inset = Math.min(1, Math.max(0, (localX + 16) / 16), Math.max(0, (buildings[station].base[1] + 8 - localX) / 25));
    const depth = inset * inset * (3 - 2 * inset);
    traveler.setAttribute("transform", `translate(${midX} ${horizon + 1 - 5 * depth}) scale(${.89 - .055 * depth})`);
    const phase = current * Math.PI * 12 + .73;
    const walking = Math.min(1, current * 9, (3 - current) * 9);
    const stride = Math.cos(phase) * walking + .22 * (1 - walking);
    const bob = Math.sin(phase) ** 2 * 1.8 * walking;
    torso.setAttribute("transform", `translate(0 ${bob})`);
    for (const [leg, direction] of [[rearLeg, -1], [frontLeg, 1]]) {
      const offset = stride * direction;
      const x = 15 * offset;
      const lift = Math.max(0, Math.sin(phase) * direction) * (1 - Math.abs(offset)) * 9 * walking;
      const knee = 5 + offset * 8;
      leg.setAttribute("d", `M0 ${-37+bob} Q${knee-2} -29 ${knee} -21 L${x} ${-3-lift} l6 1`);
    }
    rearArm.setAttribute("transform", `rotate(${-stride*21} 1 -58)`);
    frontArm.setAttribute("transform", `rotate(${stride*24} 1 -58)`);
    forearm.setAttribute("transform", `rotate(${(1 - walking) * 78} 9 -47)`);
  }

  function mount() {
    const host = document.getElementById("world");
    if (!host) return;
    host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="display:block;width:100%;height:100%;overflow:hidden;pointer-events:none" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      ${definitions}
      ${atmosphere}
      <defs>${sunlight}</defs>
      <g class="cw-sky">
        <use href="#cw-sun" x="16%" y="55%"/>
        <use class="cw-sunlight" href="#cw-sun-halo" x="16%" y="55%" opacity=".25"/>
        <g stroke="#858975" opacity=".8">${cloudBank}</g>
        <g class="cw-flight" stroke="#666d5e">
          <use href="#cw-bird" x="27%" y="47%"/><use href="#cw-bird" x="27%" y="47%" transform="translate(22 -7)"/>
        </g>
        <g class="cw-flight cw-flight-late" stroke="#666d5e">
          <use href="#cw-bird" x="85%" y="51%"/><use href="#cw-bird" x="85%" y="51%" transform="translate(-18 -8)"/>
        </g>
      </g>
      <g class="cw-globe">
        <circle cy="${radius}" r="${radius}" fill="#e6e7d6" stroke="none"/>
        <g clip-path="url(#cw-earth-clip)"><g class="cw-continents">${globeArt}</g>${grid}</g>
        <circle cy="${radius}" r="${radius-7}" stroke="#858a72" stroke-dasharray="14 3 2 7" stroke-width=".8"/>
        <g stroke="#72765d" stroke-width=".9">${rim}</g>
        <circle cy="${radius}" r="${radius}" stroke-width="2.2"/>
      </g>
      <g class="cw-streets">${scenery.map(([place, id, scale]) => onSurface(place, id, scale)).join("")}
        <g stroke-width="1.25">${buildingLayer("room-art-")}</g>
      </g>
      <g class="cw-traveler">
        <ellipse cx="1" cy="0" rx="18" ry="1.7" fill="${ink}" stroke="none" opacity=".27"/>
        <path class="cw-rear-leg" stroke="#636651" stroke-width="5.6"/><path class="cw-front-leg" stroke="${ink}" stroke-width="6.1"/>
        <g class="cw-torso">
          <path class="cw-rear-arm" d="M0-57q-2 6-7 12l-8 4" stroke="#61644f" stroke-width="4.3"/>
          <path d="M-5-61q4-3 8-1l6 8-4 17q-7 3-13-2l1-12Z" fill="${ink}"/>
          <path d="M-5-60l4 3-7 16-5-2 4-15Z" fill="${gold}" stroke-width="1.4"/>
          <path d="M0-63l1-6 7 1-1 7-4 3Z" fill="${paper}"/>
          <path d="M-1-71q-1-7 6-8 7-1 8 5l1 3 2 3-3 1-1 3-5 1-5-3Z" fill="${paper}"/>
          <path d="M0-67q-5-2-4-8-3-1-2-4 2-4 7-3 5-5 9-1 5-1 6 4 0 4-6 4l-3-1-2 6-3-2Z" fill="${ink}"/>
          <path d="M11-73h1m-4 6 2 1" stroke-width=".85"/>
          <g class="cw-front-arm"><path d="M3-57l6 10" stroke="${ink}" stroke-width="4.8"/>
            <g class="cw-forearm"><path d="M9-47l9-4" stroke="${ink}" stroke-width="4.8"/>
              <path d="M16-50l4-3 2 1-3 3Z" fill="${paper}" stroke-width="1.3"/></g>
          </g>
          <path d="M-5-39l8 1" stroke="${paper}" stroke-width=".9"/>
        </g>
      </g>
      <g class="cw-facades" stroke-width="1.3">${buildingLayer("front-")}</g>
      </svg>`;
    svg = host.querySelector("svg");
    [streets, facades, globe, traveler, rearLeg, frontLeg, rearArm, frontArm, forearm, torso] =
      ["streets","facades","globe","traveler","rear-leg","front-leg","rear-arm","front-arm","forearm","torso"].map(name => svg.querySelector(`.cw-${name}`));
    function resize() {
      const box = host.getBoundingClientRect();
      if (box.width <= 1 || box.height <= 1) return;
      const captions = document.querySelectorAll("#annotations .annotation");
      const heightScale = Math.min(...buildings.map(({scale, top}, index) => {
        const captionHeight = captions[index]?.offsetHeight || (box.width < 600 ? 225 : 210);
        return (box.height * .78 - captionHeight - 32) / (top * scale);
      }));
      screenScale = Math.min(box.width / 390, Math.max(.28, heightScale),
        Math.max(1, Math.min(1.48, box.width / 920)));
      width = box.width / screenScale;
      height = box.height / screenScale;
      horizon = height * .78;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      drawCareerWorld(current);
      window.dispatchEvent(new Event("careerworldresize"));
    }
    window.resizeCareerWorld = resize;
    resize();
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(host);
    else window.addEventListener("resize", resize);
  }
  window.drawCareerWorld = drawCareerWorld;
  window.getCareerLabelAnchors = getCareerLabelAnchors;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
