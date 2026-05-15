const authorize = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.send("Forbidden");
    }
    next();
  };
};

export default authorize;