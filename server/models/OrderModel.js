const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },

        symbol:{
            type:String,
            required:true,
            uppercase:true
        },

        companyName:{
            type:String,
            required:true
        },

        quantity:{
            type:Number,
            required:true
        },

        price:{
        type:Number,
        required:true
        },

        orderType:{
            type:String,
            enum:["BUY" , "SELL"],
            required:true
        },

        orderCategory:{
            type:String,
            enum:["MARKET", "SL"],
            default:"MARKET"
        },

        triggerPrice:{
            type:Number,
        },

        status:{
            type:String,
            enum:["COMPLETED", "PENDING" , "CANCELLED", "FAILED"],
            default:"COMPLETED"
        },

        executedAt:{
            type:Date,
        }
    },
{
    timestamps:true
}

);

module.exports = mongoose.model("Order", orderSchema);
