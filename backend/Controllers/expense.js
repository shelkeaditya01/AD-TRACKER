const ExpenseSchema=require('../Models/ExpenseModel')


exports.addExpense=async(req,res)=>{
    const {title, amount, category, description , date}=req.body;
    const expense=ExpenseSchema({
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
        await expense.save()
        res.status(200).json({message: "Expense added"});
    }catch(err){
        res.status(500).json({message: "Server Error"});
    }
    console.log(expense);
}

exports.getExpenses=async(req,res)=>{
    try {
        const expenses=await ExpenseSchema.find({ user: req.user.id }).sort({createdAt: -1});
        res.status(200).json(expenses)
    } catch (err) {
        res.status(500).json({message: "Server Error"});
    }
}

exports.deleteExpense=async(req,res)=>{
    const {id}=req.params;
    try {
        const expense = await ExpenseSchema.findOne({ _id: id, user: req.user.id });
        if (!expense) {
            return res.status(404).json({message: "Expense not found"});
        }
        await ExpenseSchema.findByIdAndDelete(id);
        res.status(200).json({message: "Expense deleted"});
    } catch (err) {
        res.status(500).json({message: "Server Error"});
    }
}