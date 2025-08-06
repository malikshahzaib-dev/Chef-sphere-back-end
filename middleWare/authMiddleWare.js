import jwt from "jsonwebtoken"
import User from "../Models/userModel.js";


const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(authHeader, 'auth header')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token missing or malformed' });
  }

  const tokenArray = authHeader.split(' ');

  const token = tokenArray[1]
  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    console.log(decoded, 'decoded')
    const user = await User.findById(decoded.userId)
    req.user = user;
    next();
  });
};

export default authMiddleware


