"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppEffects = useAppEffects;
const react_1 = require("react");
function useAppEffects({ setPulseActive }) {
    // Pulse effect for visual elements
    (0, react_1.useEffect)(() => {
        const interval = setInterval(() => {
            setPulseActive(prev => !prev);
        }, 1000);
        return () => clearInterval(interval);
    }, [setPulseActive]);
}
//# sourceMappingURL=useAppEffects.js.map