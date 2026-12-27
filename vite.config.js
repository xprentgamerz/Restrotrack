import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tw from '@tailwindcss/vite'
import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({plugins:[react(),tw(),VitePWA({registerType:'autoUpdate',manifest:{name:'RestroTrack, The Yellow Chilli',short_name:'RestroTrack',display:'standalone',theme_color:'#8f1d14',background_color:'#fffaf0',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml'}]}})]})
