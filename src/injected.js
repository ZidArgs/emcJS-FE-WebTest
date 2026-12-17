import FileLoader from "@emcjs/core/util/file/FileLoader.js";
import "@emcjs/fe/ui/theme/ThemeEditor.js";
import GlobalStyleVariables from "@emcjs/fe/util/style/GlobalStyleVariables.js";

const colors = await FileLoader.json("/colors.json");

const themeEditorEl = document.createElement("emc-editor-theme");
themeEditorEl.loadValues(colors);
document.body.appendChild(themeEditorEl);

const overwrittenVars = new Map();
themeEditorEl.addEventListener("color", (event) => {
    const {
        name,
        value
    } = event.data;
    if (typeof value !== "string" || !value) {
        GlobalStyleVariables.delete(name);
        overwrittenVars.delete(name);
    } else if (value.startsWith("#")) {
        GlobalStyleVariables.set(name, value);
        overwrittenVars.set(name, value);
    } else {
        GlobalStyleVariables.set(name, `var(--${value})`);
        overwrittenVars.set(name, `var(--${value})`);
    }
});

window.extractCSSVars = function() {
    const result = [];
    for (const [name, value] of overwrittenVars) {
        result.push(`--${name}: ${value};`);
    }
    return result.join("\n");
};
