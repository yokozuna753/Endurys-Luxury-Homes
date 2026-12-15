import { MotionGlobalConfig } from "framer-motion";
import {
  getPrefersReducedMotion,
  subscribeToReducedMotion,
} from "./reducedMotion";

export { AnimatePresence, motion } from "framer-motion";

// Components import framer-motion through this file, so the setting below is in place
// before any of them can animate, and framer-motion stays out of pages that do not use it.
// MotionConfig reducedMotion="user" is not enough: a photo still slides back after a drag,
// and one already on the page ignores a change of the setting.
function applyReducedMotionSetting() {
  MotionGlobalConfig.skipAnimations = getPrefersReducedMotion();
}

applyReducedMotionSetting();
subscribeToReducedMotion(applyReducedMotionSetting);
