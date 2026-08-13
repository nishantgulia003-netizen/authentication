const app = require("./src/app");


async function startServer(){
    await app.listen(3000,()=>{
        console.log("Server is connected and running on port 3000 ");
    })
}

startServer();