const {model}=require('mongoose');
const WatchListSchema=require('../Schemas/WatchListSchema');

const WatchListModel=new model("watchlist",WatchListSchema);

module.exports=WatchListModel;