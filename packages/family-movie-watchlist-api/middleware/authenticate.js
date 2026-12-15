import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const { authorization } = req.headers;
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'No token provided.',
    });
  }

  const token = authorization.replace('Bearer ', '');
  try {
    const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verifiedToken;
  } catch {
    return res.status(401).json({
      error: 'Invalid or expired token.',
    });
  }
  
  next();
}
