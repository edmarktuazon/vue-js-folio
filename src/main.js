import { createApp } from "vue";
import "../src/style.css";
import App from "./App.vue";
import router from "./router";

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { MotionPlugin } from "@vueuse/motion";

// solid icons
import {
  faCode,
  faFile,
  faPaperPlane,
  faGlobe,
  faServer,
  faCloud,
  faArrowUpRightFromSquare,
  faDatabase,
  faChevronRight,
  faEnvelope,
  faLock,
} from "@fortawesome/free-solid-svg-icons";

// brand icons
import {
  faHtml5,
  faCss3Alt,
  faBootstrap,
  faJs,
  faNodeJs,
  faVuejs,
  faGitAlt,
  faGithub,
  faPhp,
  faWordpress,
  faWix,
  faJira,
  faInstagram,
  faFacebook,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

library.add(
  // solid
  faCode,
  faFile,
  faPaperPlane,
  faGlobe,
  faServer,
  faCloud,
  faArrowUpRightFromSquare,
  faDatabase,
  faChevronRight,
  faEnvelope,
  faLock,
  // brands
  faHtml5,
  faCss3Alt,
  faBootstrap,
  faJs,
  faNodeJs,
  faVuejs,
  faGitAlt,
  faGithub,
  faPhp,
  faWordpress,
  faWix,
  faJira,
  faInstagram,
  faFacebook,
  faLinkedinIn
);

const app = createApp(App);

app.component("font-awesome-icon", FontAwesomeIcon);
app.use(router);
app.use(MotionPlugin);

router.isReady().then(() => {
  app.mount("#app");
});
