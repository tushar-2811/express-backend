import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());


app.get('/todos' , (req , res) => {
    const todos = [
        { id: 1, task: 'Buy groceries', completed: false },
        { id: 2, task: 'Walk the dog', completed: true },
        { id: 3, task: 'Read a book', completed: false },
    ];
    res.json(todos);
    return;
})




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});