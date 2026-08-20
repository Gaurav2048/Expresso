import { Request, Response, NextFunction } from 'express';


/***
 * 
 * This middleware will sit in express app and track core vitals and let know the health of the app. 
 * 
 */


const middleware = (req: Request, res: Response, next: NextFunction) => {
  // Middleware logic here
  const startTime = Date.now();
  
  const matrix: any = {
    method: req.method,
    url: req.url,
    time: null,
    ip: req.ip,
    params: req.params,
    query: req.query,
    body: req.body,
    error: null
  }
  req.on('end', () => {
    // Perform any necessary cleanup or finalization here
    const endTime = Date.now();
    matrix.time = endTime - startTime;  
});

  req.on('error', (err) => {
    const endTime = Date.now();
    matrix.time = endTime - startTime; 
    matrix.error = err;
  });
  next();
};

export default middleware;