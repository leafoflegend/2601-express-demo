import chalk from 'chalk';

const logger = (request, response, next) => {
    console.log(chalk.red(request.method), chalk.cyan(request.path));

    next();
};

export default logger;
