const asyncHandler = (func)=>  async( req, res, next) =>{
           try {
           await func(req, res, next);
           } catch (error) {
            res.status( error.statusCode|| 400).json({
                success:false,
                message:error.message
            })
           }
}
export default asyncHandler;


// const asyncHandler = (func)=>  async( req, res, next) =>{
//            try {
//            await func(req, res, next);
//            } catch (error) {
//             res.status( error.code || 400).json({
//                 success:false,
//                 message:error.message
//             })
//            }
// }



// /**
//  * const asyncHandler =(requestHandler)=>{
//  * (res, req, next)=>{
//  * Promise.resolve(requestHandle(req, res, next)).reject((err)=>next(err))
//  * }}
//  */

// export default asyncHandler;