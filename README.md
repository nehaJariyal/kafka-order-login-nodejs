# Steps To RUN:

```
docker-compose -f docker-compose.yaml up
```
Once kafka is reday and topic has been created, then open new terminal and run this command 
```
docker-compose -f docker-service-compose.yaml up --build
```
### signup
```
http://localhost:3000/signup
{
"username": "neha6266",
"password": "neha@123456",
"userid": "neha23"
}
```

### login
```
http://localhost:3000/login
{
  "username": "neha6266",
  "password": "neha@123456"
}
```

### Create order
```
http://localhost:9090/createOrder
{
"userid": "neha123",
"orderid": "cycle12",
"productName": "cycle",
"address": "pathankot",
"email": "ataak568@jhsbj.com"
}
```

### Payment 
```
http://localhost:9093/payment
{ 
    "userid": "neha12",
    "orderid": "cycl12",
    "productName": "cycle",
    "paymentAmount": "3000"
}
```
    
  

