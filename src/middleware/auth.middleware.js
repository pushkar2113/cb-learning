const jwt = require('jsonwebtoken');

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ error: "Unathorized" });

  }

  try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET);

    if (decoded.role!='artist') {
    return res.status(403).json({ error: "You don't have artist acess" });  
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: error.messsage });
  }
}


async function authUser(req,res,next) {
  
  console.log(req,"eheheheh")
  const token = req.cookies.token;
  console.log(token,"----------");

  if (!token) {
    return res.status(401).json({ error: "Unathorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log(decoded);


    if (decoded.role != 'artist') {
      return res.status(403).json({error:"You don't have permission to get fetch music"})
    }
    next();
  } catch (error) {
    return res.status(401).json({ error: error.messsage });
  }
}

module.exports = { authArtist ,authUser};