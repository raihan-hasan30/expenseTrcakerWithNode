
import http from "http"
import router from "./routes/index.js";

const PORT = 3090;

const server = http.createServer(router)

server.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`)
})

