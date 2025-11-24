const mongoose=require('mongoose');

const LinkSchema=new mongoose.Schema({
    code:{type:String, required:true,unique:true,index:true},
    url:{ type:String, required:true},
    custom:{type:Boolean,default:false},
    createdAt:{type:Date, default:Date.now},
    clicks:{type:Number,default:0 },
});

module.exports=mongoose.model('Link',LinkSchema);
