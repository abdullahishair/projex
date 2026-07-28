import chalk from "chalk";

export const Debbuger = {
  debbugError: (error: Error | any, context: string) => {
    const err = JSON.stringify({
      context: error.message,
      message: error.message,
      name: error.name,
      stack: error.stack,
    });

    console.log(chalk.red("ERROR", err));
  },

  debbugLoggerInfo: (info: string) => {
    console.log(chalk.green(info));
  },
};
