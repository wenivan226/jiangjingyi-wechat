
const crypto = require("crypto");

module.exports = (req, res) => {
  if (req.method !== "GET") {
    return res.status(200).send("success");
  }

  const token = process.env.WECHAT_TOKEN;
  const { signature, timestamp, nonce, echostr } = req.query;

  if (!token || !signature || !timestamp || !nonce || !echostr) {
    return res.status(403).send("Missing parameters");
  }

  const hash = crypto
    .createHash("sha1")
    .update([token, timestamp, nonce].sort().join(""))
    .digest("hex");

  if (hash === signature) {
    return res.status(200).send(echostr);
  }

  return res.status(403).send("Invalid signature");
};
