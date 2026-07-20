const express=require('express')

const router=express.Router()

const Customer=require('../model/Customer')  // reference from model folder 

// how to create a new record

// Create
router.post("/", async (req,res)=>{
    const customer =
    await Customer.create(req.body);

    res.json(customer);
});

// Read
router.get("/", async(req,res)=>{
    const customers =
    await Customer.find();

    res.json(customers);
});


//update

// Update

router.put("/:id", async (req, res) => {
  try {
    const cust = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(cust);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.delete("/:id", async(req,res)=>{
    await Customer.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message:"Deleted Successfully"
    });
});


module.exports=router