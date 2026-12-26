const viewportHeightCorrection = {
    postcssPlugin: 'viewport-height-correction',
    Declaration(decl) {
        const value = decl.value;
        const finder = /(-?[0-9.]+)vh/g;

        if (!finder.test(value) || /var\(--vh,\s*1vh\)/.test(value)) return;

        const correctedValue = value.replace(finder, 'calc(var(--vh, 1vh) * $1)');
        decl.cloneAfter({ value: correctedValue });
    },
};

module.exports = {
    plugins: [viewportHeightCorrection],
};
