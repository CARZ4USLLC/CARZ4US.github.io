/* The CARZ4US Way — confirmed product terms, applied to every page, slide and manual excerpt.
   CARZ4US Certified $1,789 (EV Certified $2,789); limited warranty 3 months / 3,000 miles;
   paintless dent repair and theft protection 12 months. Loaded before site.js and app.js. */
(function () {
  const terms = s => s
    .replace(/\$1,495/g, "$1,789").replace(/\$2,784/g, "$3,078")
    .replace(/5-year paintless dent repair/gi, "12-month paintless dent repair")
    .replace(/3-month limited warranty/g, "3-month / 3,000-mile limited warranty")
    .replace(/3-month warranty/g, "3-month / 3,000-mile warranty")
    .replace(/(Limited warranty<\/td>\s*<td>)3 months(?! \/)/g, "$13 months / 3,000 miles")
    .replace(/Limited warranty 3 months(?! \/)/g, "Limited warranty 3 months / 3,000 miles")
    .replace(/(Theft protection<\/td>\s*<td>)Up to \$10,000/g, "$112 months, up to $10,000")
    .replace(/Theft protection Up to \$10,000/g, "Theft protection 12 months, up to $10,000")
    .replace(/(?<!12-month )theft protection up to \$10,000/g, "12-month theft protection up to $10,000")
    .replace(/\$1,789(?! is a lot)(?! \+)(?! \/ EV)/g, "$1,789 / EV $2,789")
    .replace(/\$3,078(?! \/ EV)/g, "$3,078 / EV $4,078");
  const fix = o => { if (Array.isArray(o)) o.forEach((v, i) => { if (typeof v === "string") o[i] = terms(v); else fix(v); });
    else if (o && typeof o === "object") Object.keys(o).forEach(k => { if (typeof o[k] === "string") o[k] = terms(o[k]); else fix(o[k]); }); };
  if (window.SOURCE) fix(window.SOURCE);
  Object.keys(C).filter(k => !["P", "decisions", "nav", "pdfFiles"].includes(k)).forEach(k => fix(C[k]));
  const srcOf = k => [...new Set(C.P[k].vals.flatMap(v => v.src))];
  C.P.cert.vals = [{v:"$1,789 / EV $2,789", src:srcOf("cert")}];
  C.P.total.vals = [{v:"$3,078 / EV $4,078", src:srcOf("total")}];
  C.P.dent.vals = [{v:"12 months", src:srcOf("dent")}];
  C.P.warranty.vals = [{v:"3 months / 3,000 miles", src:srcOf("warranty")}];
  C.P.theft.vals = [{v:"for 12 months, up to $10,000", src:srcOf("theft")}];
  const products = V.products;
  V.products = () => terms(products());
  if (products.after) V.products.after = products.after;
})();
