import {defineConfig} from 'vite';
import {readdirSync} from 'node:fs';
export default defineConfig({base:'./',build:{rollupOptions:{input:['index.html',...readdirSync('projects').map(name=>'projects/'+name)]}}});
