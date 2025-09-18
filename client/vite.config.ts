/*
 * @Author: WendyRl wendyrl20000131@gmail.com
 * @Date: 2025-09-18 16:10:44
 * @LastEditors: WendyRl wendyrl20000131@gmail.com
 * @LastEditTime: 2025-09-18 16:11:34
 * @FilePath: \donation-inventory\client\vite.config.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000'
    }
  }
})
