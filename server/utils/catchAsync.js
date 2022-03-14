const catchAsync = (fn) => {
    return function(req, res, next) {
        try {
         fn(req, res, next)
        } catch(err) {
            next(err)
        }
    }
}

module.exports = catchAsync