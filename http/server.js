import http from "http";
import dotenv from "dotenv";
dotenv.config();

console.log("Senth");
const PORT = process.env.PORT || 8000;

const server = http.createServer();

const user = ["Senthil", "Kumar"];

server.on("request", (req, res) => {
  if (req.url === "/getdata") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(user));
  }

  if (req.method === "POST" && req.url === "/postdata") {
    let data = "";

    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      try {
        const parsedName = JSON.parse(data);
        user.push(parsedName.name);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            message: "User data added successfully",
            users: user,
          })
        );
      } catch (err) {
        res.statusCode = 401;
        res.end("Inavlid JSON ");
      }
    });
  }
  if (req.method === "delete" && req.url === "/deletedata") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
  }
  req.on("end", () => {
    try {
      const parsedName = JSON.parse(data);
      if (!parsedName.name) {
        res.statusCode = 400;
        res.end("Invalid data");
        return;
      }
      const index = user.findIndex(parsedName.name);

      if (index === -1) {
        res.statusCode = 401;
        res.end("User not found");
        return;
      }
      const user = user.filter((name) => name !== parsedName.name);
      res.statusCode = 201;
      res.end(
        JSON.stringify({
          message: "User data is deleted sucessfully",
          users: user,
        })
      );
    } catch (err) {
      res.statusCode = 401;
      res.end("Invalid JSON");
    }
  });
});

// setTimeout(() => {
//   server.close(() => {
//     console.log("server closed");
//   });
// }, 3000);

server.timeout = 5000;

server.keepAliveTimeout = 10000;

server.maxHeadersCount = 3;

server.on('error', (err) => {
  console.log('Server error', err.message);
});

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
