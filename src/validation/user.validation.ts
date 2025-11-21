import Joi from "joi";


const userValidation = Joi.object(
    {
        id:Joi.number().optional(),
        name:Joi.string(),
        email:Joi.string().email().optional(),
        password:Joi.string().optional()
    }
)



const userCreationValidation = Joi.object({

    name: Joi.string().trim().required(), 
    email: Joi.string().email().trim().required(), 
    password: Joi.string().min(6).required()
    .messages({
        'string.pattern.base': 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&).',
        'string.min': 'Password must be at least 8 characters long.',
        'any.required': 'Password is required.',
    }),
    
});

export { userCreationValidation, userValidation }