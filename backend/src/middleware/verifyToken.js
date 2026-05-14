import jwt from 'jsonwebtoken'

export async function verifyToken(req, res, next) {
  try {
    const token = req.cookies.token;
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET_KEY)
    if(!decoded) {
        return res.status(200).json({
          message: "Unauthorized!, Invalid token.",
          error: true,
          success: false,
        });
    }

    req.userId = decoded.id;
    req.userEmail = decoded.email;
    

    next();
  } catch (error) {
    return res.json({
      message: error.message || "Server Error : Something went wrong",
      error: true,
      success: false,
    });
  }
}
