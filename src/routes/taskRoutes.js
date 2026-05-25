const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'Estudar Kubernetes'
    }
  ]);
});

router.post('/', (req, res) => {

  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      field: 'title',
      message: 'must not be blank'
    });
  }

  res.status(201).json({
    id: 1,
    title
  });
});


module.exports = router;