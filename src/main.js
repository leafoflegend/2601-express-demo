import express from 'express';
import chalk from 'chalk';
import visitsRouter from './routers/visits.js';
import patientsRouter from './routers/patients.js';

const PORT = 3000;

const app = express();

app.use(express.json());

app.use((request, response, next) => {
    console.log(chalk.red(request.method), chalk.cyan(request.path));

    next();
});

app.get('/ping', (request, response, next) => {
    response.send('PONG');
});

app.use('/visits', visitsRouter);
app.use('/patients', patientsRouter);

// NOTE: Error Handler - Should be FINAL thing!
app.use((request, response, next) => {
    response.send(`Cannot ${request.method} ${request.path}!`);
});

const startServer = () => {
    console.log(chalk.cyan(`Starting server...`));
    app.listen(PORT, () => {
        console.log(chalk.green(`Server is listening on PORT: ${PORT}`));
    });
};

startServer();
