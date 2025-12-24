import { Schema,model } from "mongoose";


const orderSchema = new Schema({
    userId:{
        type:String,
        required:true,
        // References SQL Server Users.Id
    },
    cartItem:[
        {
            productId:{type:Schema.ObjectId, ref : "product"},
            quantity:{
              type:Number,
              default:1
            },
            price:Number,
            totalProductDiscount:Number
          }
    ],
    shippingAddress:{
        street:String,
        city:String,
        phone:Number
    },
     orderStatus:{
        type:String,
        enum:['processing','pending','shipped','delivered','canceled'],
        default:'processing'
    },
    paymentMethod:{
        type:String,
        enum:['card','cash'],
        default:'cash'
    },
    isPaid:{
        type:Boolean,
        default:false
    },
    isDelivered:{
        type:Boolean,
        default:false
    },
    totalOrderPrice:Number,
    orderAt:Date,
    paidAt:Date,
    deliveredAt:Date
})

export const orderModel = model('order',orderSchema)