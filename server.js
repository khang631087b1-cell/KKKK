const express = require("express");
const app = express();

// Nếu chạy sau proxy (Nginx, Render, Railway, Heroku, Vercel...), bật trust proxy
app.set("trust proxy", true);

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    // x-forwarded-for có thể chứa danh sách: "clientIP, proxy1, proxy2" -> lấy IP đầu tiên
    return forwarded.split(",")[0].trim();
  }
  return (
    req.headers["cf-connecting-ip"] || // Nếu dùng Cloudflare
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    req.ip ||
    "unknown"
  );
}

app.get("/track", (req, res) => {
  const id = req.query.id || "unknown";
  let ip = getClientIp(req);

  // Chuẩn hóa IPv6-mapped IPv4 (ví dụ "::ffff:192.168.1.1" -> "192.168.1.1")
  if (ip.startsWith("::ffff:")) {
    ip = ip.slice(7);
  }

  console.log({
    id,
    ip,
    userAgent: req.headers["user-agent"],
    time: new Date().toISOString(),
  });

  // Trả về 204 No Content cho request tracking nhẹ
  res.status(204).end();
});

app.listen(3000, () => {
  console.log("Server đang chạy tại http://localhost:3000");
});
