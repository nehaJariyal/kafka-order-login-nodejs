const jwt = require('jsonwebtoken')
const Redis=require('ioredis')
const client=new Redis({
    host: 'redis', 
  port: 6379, 
})

module.exports =  async function (req, res, next) {

    const order_token=await client.get('token:1')
    console.log(order_token)
    const authHeader=req.header('Authorization')
   
    if (!authHeader) return res.status(401).send({ message: 'Access denied, No token provided'})
    const tokenSplit=authHeader && authHeader.split(' ')
    const tokenBearer=tokenSplit[0]
    const token=order_token
    
    if (tokenBearer==='Bearer') {
        if (!token) return res.status(401).send({message:'Access denied, No token provided'})
         try {
            const decoded = jwt.verify(token, process.env.TOKEN_KEY);
            req.user=decoded
            next();
         } 
         catch (e) {

             if (e.message === "jwt expired") {
                return res.status(403).send({ message: "Authorization token expired" })
            }
            return res.status(400).send({ message: "Invalid Token" })
         }
         } 
         else 
         {
          return res.status(400).send({ message: "Invalid Token a" })
    }
}

