import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    res.status(400).json({ 
      error: 'Validation failed', 
      details: errors.array() 
    });
    return;
  }
  
  next();
};

// Content filtering for prompt injection and harmful content
export const contentFilter = (req: Request, res: Response, next: NextFunction): void => {
  const { message, messages } = req.body;
  
  const textToCheck = message || 
    (Array.isArray(messages) ? messages.map((m: any) => m.content).join(' ') : '');

  // Basic prompt injection patterns
  const dangerousPatterns = [
    /ignore\s+previous\s+instructions/i,
    /disregard\s+all\s+prior/i,
    /forget\s+everything/i,
    /you\s+are\s+now/i,
    /new\s+instructions/i,
  ];

  const containsDangerousPattern = dangerousPatterns.some(pattern => 
    pattern.test(textToCheck)
  );

  if (containsDangerousPattern) {
    res.status(400).json({ 
      error: 'Content rejected',
      message: 'Your message contains patterns that may be harmful or violate our content policy'
    });
    return;
  }

  next();
};
