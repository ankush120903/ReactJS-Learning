import React from "react";

const Post = React.memo(()=>{


    console.log("Post render");
    return(
        <>
        <h1>Your name is {value.name}and Age is {value.age}</h1>
        </>
    )
})

export default Post;