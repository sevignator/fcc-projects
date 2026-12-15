export function authorizeModification(req, res, next) {
  const userId = Number.parseInt(req.params.userId);
  const { user } = req;

  const isParent = user.role == 'parent';
  const isOwner = user.role === 'child' && userId === Number.parseInt(user.id);

  if (!isParent && !isOwner) {
    return res.status(403).json({
      error: 'Access denied',
    });
  }

  next();
}
