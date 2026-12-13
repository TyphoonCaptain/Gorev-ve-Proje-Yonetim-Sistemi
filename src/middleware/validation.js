// Validation middleware ile görev ekleme ve güncelleme işlemlerinde gerekli alanların dolu olup olmadığını kontrol et
const validationMiddleware = (req, res, next) => {
    const { title, description, priority, assignee } = req.body;
    if (!title || !description || !priority || !assignee) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    next();
};

module.exports = validationMiddleware;