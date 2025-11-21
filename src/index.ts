import "dotenv/config.js"

import express,{Express} from "express"
import UserRoute  from "./routes/user.router.js"

const app:Express  = express()
const port = process.env.PORT || 3000


app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({extended:true,limit:'16kb'}))

app.get("/",
    (req,res) => {
        return  res.send("Welcome to prisma learning")
    }
)
app.get("/api",
    (req,res) => {
        return  res.send("Welcome to prisma learning")
    }
)

app.use("/api/users",UserRoute)

app.listen(port,
    () => {
        console.log(`localhost is running on the port no ${port}`)
    }
)