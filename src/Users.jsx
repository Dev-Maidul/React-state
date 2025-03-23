import { use } from "react"

export default function LoadUsers({userdata})
{
    const user=use(userdata);
    return (
        <h1>User: {user.length}</h1>
    )
}