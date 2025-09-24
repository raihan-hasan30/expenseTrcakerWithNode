
const router = (req, res) => {

  const myUrl = new URL(req.url, `http://${req.headers.host}`)
  const pathname = myUrl.pathname;
  const method = req.method

  if (method === "GET" & pathname === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify({ message: "this is get route" }))
  }

  if (method === "POST" & pathname === "/add") {
    return addANewTrans
  }

}
export default router