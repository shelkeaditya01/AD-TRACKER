const IncomeSchema=require('../Models/IncomeModel')


exports.addIncome=async(req,res)=>{
    const {title, amount, category, description , date}=req.body;
    const income=IncomeSchema({
        user: req.user.id,
        title,
        amount,
        category,
        description,
        date
    })

    try{
        if(!title || !amount || !category || !description || !date){
            return res.status(400).json({message: "All fields are required"});
        }
        if(amount<=0){
            return res.status(400).json({message: "Amount must be positive number"});
        }
        await income.save()
        res.status(200).json({message: "Income added"});
    }catch(err){
        res.status(500).json({message: "Sever Error"});
    }
    console.log(income);
}

exports.getIncomes=async(req,res)=>{
    try {
        const incomes=await IncomeSchema.find({ user: req.user.id }).sort({createdAt: -1});
        res.status(200).json(incomes)
    } catch (err) {
        res.status(500).json({message: "Server Error"});
    }
}

exports.deleteIncome=async(req,res)=>{
    const {id}=req.params;
    try {
        const income = await IncomeSchema.findOne({ _id: id, user: req.user.id });
        if (!income) {
            return res.status(404).json({message: "Income not found"});
        }
        await IncomeSchema.findByIdAndDelete(id);
        res.status(200).json({message: "Income deleted"});
    } catch (err) {
        res.status(500).json({message: "Server Error"});
    }
}