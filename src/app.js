#!/usr/bin/env node

const { Command } = require("commander");
const fsPromises = require("fs").promises;
const path = require("path");
const openai = require("openai");
const dotenv = require("dotenv");
dotenv.config({ quiet: true, override: false });
const client = new openai({ apiKey: process.env.OPENAI_API_KEY });

async function summarizeText(text, options) {
  let summary = "";
  let instructions =
    "Summarize text concisely. Break main concepts into bullet points. If text has any lists or array of items transcribe them into bullet points.";
  let top_p_value = 0.2;

  if (options.sentiment) {
    instructions =
      "Your response should have two sections: 'Summary' and 'Sentiment'. Summarize text concisely. Break main concepts into bullet points as well as providing deep analysis of text.  If text has any lists or array of items transcribe them into bullet points. Also, perform sentiment analysis on text  as 'positive','negative',or 'nuetral' and explain your reasoning thoroughly";
  }

  if (options.keyword) {
    instructions +=
      "Also add a third section for 'Keywords'. This section will present data in a data that should have the following columns: 'Keyword', 'Repition Rate', and 'Importance'. Fill in the table with the keywords retrieved from the text filling in the Keyword and Repitition Rate found in the text. The importance column for each Keyword is a combination of number of times it has been repeated and the tone it is used in. More emphatic, emotional, strong, or presuasive language denotes a more important keyword than emotionless, weak, and nonpresuasive language.";
  }

  if (options.pirate) {
    instructions += "Your tone and role is that of a roudy pirate.";
    top_p_value = 0.7;
  }

  try {
    summary = await client.responses.create({
      model: "gpt-4o",
      input: text,
      instructions: instructions,
      max_output_tokens: 500,
      top_p: top_p_value,
    });
  } catch (error) {
    console.error("Error retrieving response: ", error);
    process.exit(1);
  }

  return "Sumamry: \n", summary.output_text;
}

function init() {
  const program = new Command();
  program
    .name("Mr. Summarizer")
    .description(
      "MR Summarizer is a Command-Line Interface (CLI) application built with Node.js that allows users to summarize text quickly and efficiently."
    )
    .version("0.1.0");

  program
    .option("-f, --file", "File path provided to summarize document")
    .option(
      "-p, --pirate",
      "Mr. Summarizer will speak like a pirate. Arr matey!!"
    )
    .option(
      "-s, --sentiment",
      "Mr. Summarizer will also perform sentiment analysis."
    )
    .option("-k, --keyword", "Mr. Summarizer will also a keyword search.")
    .hook("preAction", (thisCommand, actionCommand) => {
      if (thisCommand.opts().file) {
        const allowedExtensions = [".txt", ".rtf", ".md"];
        const ext = path.extname(actionCommand.args[0]);
        if (!allowedExtensions.includes(ext)) {
          console.error(
            `Error: Only files with the following extensions are allowed: ${allowedExtensions.join(
              ", "
            )}`
          );
          process.exit(1);
        }
      }
    })
    .argument("<input>", "File or string given to Mr. Summarizer to summarize")
    .action(async (input) => {
      const options = program.opts();
      let summary = "";

      if (options.file) {
        try {
          input = await fsPromises.readFile(input, "utf8");
        } catch (error) {
          console.error("There was a problem with receiving the file:", error);
          process.exit(1);
        }
      }

      summary = await summarizeText(input, options);

      console.log(`##################\n\n${summary}\n\n##################`);

      setTimeout(() => {
        console.log("\n\nMr. Summarizer has completed summary job.\n\n");
        process.exit(0);
      }, 1000);
    });

  program.parse();
}

init();
