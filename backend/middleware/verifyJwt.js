const jwt = require("jsonwebtoken");

const verifyJwt = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.sendStatus(401);
    }

    const token = authHeader.split(" ")[1];

    console.log(token);

    jwt.verify(
        token,
        process.env.ACCESS_TOKEN,
        (err, decoded) => {
            if (err) {
                return res.sendStatus(403);
            }

            console.log("decoded user info:", decoded.UserInfo);

            req.mail = decoded.UserInfo.mail;
            req.UserInfo = decoded.UserInfo;

            next();
        }
    );
};

module.exports = verifyJwt;