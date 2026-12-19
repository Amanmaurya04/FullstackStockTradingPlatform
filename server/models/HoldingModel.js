const mongoose = require("mongoose");

const holdingSchema = new mongoose.Schema(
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
       required:true,
        },

        quantity:{
            type:Number,
            required:true
        },

        averagePrice:{
            type:Number,
            default:0
        }
    },

    {
        timestamps:true
    }
);

module.exports = mongoose.model("Holding", holdingSchema)
