

const users=[
    {id:1,name:"Senthil",password:"senthil@1233"},
    {id:2,name:"Kumar",password:"kumar@1233"}
]

export const fetchUsers=()=>
{
    return users;
};

export const addUsers=(userData)=>
{
    if(!userData.name||!userData.password)
    {
        throw new Error("Name and password are Required");
    }

    const newUser={
        id:users.length+1,
        name:userData.name,
        password:userData.password
    }

    users.push(newUser);
    return newUser;

}