export const sendJSONResponse = (res, statusCode, payload) => {
    res.setHeader('Content-Type', 'application/json')
    //dopusta pristup bilo kojoj domeni samo da koriste get metodu zluzi za deploy na netu
    res.setHeader('Access-Control-Allow-Origin', '+')
    res.setHeader('Access-Control-Allow-Methods', 'GET')
    res.statusCode = statusCode
    res.end(JSON.stringify(payload))
}