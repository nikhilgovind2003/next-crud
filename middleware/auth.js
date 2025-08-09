import jwt from "jsonwebtoken";

export function validateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: Bearer <token>

  if (!token) {
    return res.status(401).json({ error: "Access denied. Token missing." });
  }

  try {
    const secret = process.env.JWT_SECRET;
    const decoded = jwt.verify(token, secret);

    // Store full payload
    req.user = decoded;
    // Store just the userId for convenience (adjust key if payload uses 'id')
    req.userId = decoded.id || decoded.userId;

    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token.", err: err.message });
  }
}
