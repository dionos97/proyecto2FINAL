import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { swaggerDocs } from './config/swagger.js';
import userRoutes from './routes/user.routes.js';
import postRoutes from './routes/post.routes.js';
import categoryRoutes from './routes/category.routes.js';
import commentsRoutes from './routes/comments.routes.js';

const PORT = process.env.PORT || 3000;
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(userRoutes);
app.use(postRoutes);
app.use(categoryRoutes);
app.use(commentsRoutes);

swaggerDocs(app);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
