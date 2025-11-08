require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');
const PORT = process.env.PORT || 4000;

async function start(){
  try{
    await sequelize.authenticate();
    console.log('DB connected');
    app.listen(PORT, ()=> console.log('Server started on', PORT));
  }catch(e){
    console.error('Failed to start', e);
    process.exit(1);
  }
}
start();
