const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema( //database model or table
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500,
            default: ''
        },
        priority: {
            type: String,
            enum: ['low','medium','high'],
            default: 'medium'
        },
        completed: {
            type: Boolean,
            default: false
        },

    },
    {
        timestamps: true
    }
)


module.exports = mongoose.model('Task', TaskSchema)