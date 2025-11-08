const jwt = require('jsonwebtoken');
module.exports = function(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ ok:false, error:'No token' });
  const parts = auth.split(' ');
  if(parts.length!==2) return res.status(401).json({ ok:false, error:'Bad auth' });
  const token = parts[1];
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.admin = data;
    next();
  }catch(e){
    return res.status(401).json({ ok:false, error:'Invalid token' });
  }
};
