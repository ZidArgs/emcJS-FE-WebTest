import "@emcjs/fe/ui/form/button/Button.js";
import "@emcjs/fe/ui/form/element/input/checkbox/CheckboxInput.js";
import "@emcjs/fe/ui/form/element/input/number/NumberInput.js";
import "@emcjs/fe/ui/form/element/input/string/StringInput.js";
import "@emcjs/fe/ui/form/element/input/switch/SwitchInput.js";
import "@emcjs/fe/ui/form/FormField.js";
import "@emcjs/fe/ui/form/FormGroup.js";
import "@emcjs/fe/ui/icon/FontIcon.js";
import "@emcjs/fe/ui/progress/ProgressBar.js";
import "@emcjs/fe/ui/SignalIndicator.js";
import Toast from "@emcjs/fe/util/toast/Toast.js";

const generateToastBtn = document.getElementById("generate-toast");
generateToastBtn.addEventListener("click", () => {
    Toast.info({
        text: "A new Message",
        autoCloseTime: 0,
        onAction() {
            console.log("action");
        }
    });
});

