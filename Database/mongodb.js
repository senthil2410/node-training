import  express  from "express";
import { MongoClient } from "mongodb";

const app=express();

const client=new MongoClient("mongodb://localhost:27017");

const connect=async()=>
{
    try
    {
       await client.connect();
       const db=await client.db('hotel_users');
       const booking=db.collection('bookings');
        const result = await booking.find().toArray();
       console.log(result);
    }
    catch(err)
    {
       console.error("error",err);
    }
    finally
    {
        client.close();
    }

}

connect();


app.listen(8000,()=>
{
    console.log("Sever is running on port 8000")
})
