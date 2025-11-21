import "dotenv/config"
// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from "../generated/prisma/index.js";
const prisma = new PrismaClient({
    log:["query"],
    datasources: {
        db: {
          url: process.env.DATABASE_URL, 
        },
      },
})

const main = async() => {
  // const user = await prisma.user.create ({
  //   data:{
  //     id:1,
  //     name:"radheShyam",
  //     email:"radheShyam@gmail.com",
  //     password:"bhagwan",
  //   },
  //   select: { id: true, email: true, name: true, createdAt: true },

  // });

  // console.log("usre",user)
}

main()
.catch(e => console.error(e))
.finally(
  async () => {
  await prisma.$disconnect();
})



export default prisma 