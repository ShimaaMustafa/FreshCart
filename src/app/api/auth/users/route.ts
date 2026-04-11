import { NextResponse } from "next/server";

interface User {
    name: string;
    email: string;
}

const users: User[] = [
    {
        name: 'Ali',
        email: 'ali@gmail.com'
    },
    {
        name: 'Shimaa',
        email: 'shimaa@gmail.com'
    },
]


export function GET() {
    return NextResponse.json({
        message: "Success",
        users: users
    })
}

export async function POST(request: Request) {
    const user: User = await request.json();
    let isEmailExist: boolean = false;
    for (let i = 0 ; i< users.length; i++){
        if (user.email == users[i].email){
            isEmailExist = true;
        }
    }
    if (!isEmailExist){
        users.push(user);
    return NextResponse.json({
        message: "User added successfully",
        users: users
    }, {
        status: 201
    })
        
    } else{
        return NextResponse.json ({
            message: `Email '${user.email}' is already exist`
        }, {
            status: 400
        })
    }
}

