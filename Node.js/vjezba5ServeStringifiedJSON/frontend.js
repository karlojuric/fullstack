const response= await fetch("https://example.org/post", {
    method: "POST",
    body: JSON.stringify({ 
        username: "samoskaj"
    }),
    headers: {
        "Content-Type": "application/json"
    },
})