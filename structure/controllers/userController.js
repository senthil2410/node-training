import { fetchUsers,addUsers } from "../services/userServices.js";

export const getUsers=(req,res,next)=>
{
    try{
        const users=fetchUsers();
        res.status(200).json(users);
    }
    catch(err)
    {
        next(err);
    }
};

export const setUsers=(req,res,next)=>
{
    try{
        const user=addUsers(req.body);
        res.status(201).json(user);
    }
    catch(err)
    {
        next(err);
    }
};

