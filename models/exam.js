const mongoose = require('mongoose')

const examSchema = new mongoose.Schema({
  name: { type: String, required: true },
  overview: { type: String },
  eligibility: { type: String },
  exam_pattern: { type: String },
  syllabus: { type: String },
  important_dates: { type: String },
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })

module.exports = mongoose.model('Exam', examSchema)
