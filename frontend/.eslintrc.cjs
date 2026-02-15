module.exports = {
  root: true,

  // บอกให้ใช้ Parser ของ Vue เป็นหลักเพื่ออ่าน <template>
  parser: 'vue-eslint-parser',

  parserOptions: {
    // ส่วนนี้บอกให้ใช้ TS Parser สำหรับอ่านโค้ดใน <script>
    parser: require.resolve('@typescript-eslint/parser'),
    extraFileExtensions: ['.vue'],
    ecmaVersion: 2021,
    sourceType: 'module'
  },

  env: {
    node: true,
    browser: true
  },

  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended', 
    'prettier'
  ],

  plugins: [
    'vue',
    '@typescript-eslint'
  ],

  globals: {
    process: 'readonly',
    __statics: 'readonly',
    __QUASAR_SSR__: 'readonly',
    __QUASAR_SSR_SERVER__: 'readonly',
    __QUASAR_SSR_CLIENT__: 'readonly',
    __QUASAR_SSR_PWA__: 'readonly',
    Capacitor: 'readonly',
    chrome: 'readonly'
  },

  // แก้ไขจาก rrules เป็น rules (ตัวเดียว)
  rules: {
    'prefer-promise-reject-errors': 'off',
    
    // ปิดการแจ้งเตือนเรื่องตัวแปรที่ไม่ได้ใช้ (เช่น error ใน catch)
    '@typescript-eslint/no-unused-vars': 'off',
    
    // ยอมให้ใช้ require ในไฟล์ config ได้
    '@typescript-eslint/no-require-imports': 'off',
    '@typescript-eslint/no-var-requires': 'off',

    // ยอมให้ใช้ any ได้ชั่วคราวเพื่อให้รันผ่านง่ายขึ้น
    '@typescript-eslint/no-explicit-any': 'off',

    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
  }
}