4. Third Party Middleware
Popular middleware from npm:

import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';

app.use(morgan('dev'));      // HTTP request logger
app.use(cors());             // Enable CORS
app.use(helmet());           // Security headers