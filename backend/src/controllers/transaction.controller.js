const Transaction = require("../models/transaction.model");

exports.createTransaction = async (req, res) => {
  const { title, amount, category, date, notes } = req.body;

  const transaction = await Transaction.create({
    user: req.user._id,
    title,
    amount,
    category,
    date,
    notes,
  });

  res.status(201).json(transaction);
};

exports.getTransactions = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      startDate,
      endDate,
      minAmount,
      maxAmount,
    } = req.query;

    const query = { user: req.user._id };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (category && category !== "All") {
      query.category = category;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (minAmount || maxAmount) {
      query.amount = {};
      if (minAmount) query.amount.$gte = Number(minAmount);
      if (maxAmount) query.amount.$lte = Number(maxAmount);
    }

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Transaction.countDocuments(query);

    res.json({
      data: transactions,
      pages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTransactionById = async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  res.json(transaction);
};

exports.updateTransaction = async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  Object.assign(transaction, req.body);

  const updated = await transaction.save();
  res.json(updated);
};

exports.deleteTransaction = async (req, res) => {
  const transaction = await Transaction.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  await transaction.deleteOne();

  res.json({ message: "Transaction removed" });
};
