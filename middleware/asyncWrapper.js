
//if the passed in function throws an error, it will be caught and passed to the next middleware (error handling middleware)
 //pass the error to the next middleware (error handling middleware)

module.exports = (asyncfn) => {    //returns a midlleware function that wraps the passed in function and catches any errors
    return (req, res, next) => {
        asyncfn(req, res, next).catch((err) => {
            next(err)   
        })  
    }
}