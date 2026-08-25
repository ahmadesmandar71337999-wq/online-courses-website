class AppError extends Error {
    constructor() {
        super()
    }
    create(message, statusCode, statusText) {
        this.message = message
        this.statusCode = statusCode
        this.statusText = statusText
        return this
    }
}

module.exports = new AppError()  //export an opject of AppError for use it directly