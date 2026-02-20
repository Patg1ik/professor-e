import { createApp } from 'vue';

// styles
import './assets/css/normalize.css';
import './assets/css/reset.css';
import './assets/css/style.css';

import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router/index';

const pinia = createPinia();

const app: any = createApp(App);

app.use(router);
app.use(pinia);
app.mount('#app');
