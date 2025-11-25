const { plugin } = require("postcss");

/** @type {import{'tailwindcss'}.Config} */
module.exports={
  content:["./views/**/*.{html,ejs}"],
  theme:{
    extend:{},
  },
  plugins:[],
  }
