export function logger(req,res,next){
    console.log(`s{req,method}${req.url}`)
    next();
}