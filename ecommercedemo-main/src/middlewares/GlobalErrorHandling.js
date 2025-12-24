export const globalErrorHandling = (err, req, res, next) => {
  //Must be last middleware
  let error = err?.message || 'Internal Server Error';
  let code = err?.statuscode || err?.status || 500;
  
  const response = { error };
  if (process.env.MODE === "dev" && err?.stack) {
    response.stack = err.stack;
  }
  
  res.status(code).json(response);
};
