import { verifyToken } from "../utils/auth.js";

const authenticate = (req, res, next) => {
  const token = req.cookies?.["jwt-token"];

  if (!token) {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  const isValid = verifyToken(token);

  if (!isValid) {
    return res.status(401).json({
      error: "Invalid Token",
    });
  }

  req.user = isValid;

  next();
};

export default authenticate;