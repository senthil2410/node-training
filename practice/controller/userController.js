import { getUserDashboard, login } from "../service/userService.js";

export const handleLogin=async(req,res,next)=>
{
  try{
    const result=login(req.body);

    res.cookie('jwt',result.token,{
      httpOnly:true,
      sameSite:'Lax',
      maxAge:3600000,
  
    })

    return res.status(200).json({message:"Login Sucessful",result});
  }
  catch(err)
  {
     next(err);
  }

}

export const handleUserDashboard=async(req,res,next)=>
{
    try{
        const result=getUserDashboard(req);
        return res.status(200).json({message:"Dashboard page",result});
    }
    catch(err)
    {
        next(err);
    }
}

