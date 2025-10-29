#!/usr/bin/env node

const { Command } = require("commander");
const fsPromises = require("fs").promises;
const path = require("path");
const openai = require("openai");
const dotenv = require("dotenv");
dotenv.config({ quiet: true, override: false });
const client = new openai({ apiKey: process.env.OPENAI_API_KEY });

async function summarizeText(text, pirateMode) {
  let summary = "";
  let instructions =
    "Summarize text concisely. Break main concepts into bullet points. Give opinion about the writing, what mood it is in, and how well written it is.";
  let top_p_value = 0.2;
  if (pirateMode) {
    instructions += "Your tone is that of a pirate.";
    top_p_value = 0.7;
  }

  try {
    summary = await client.responses.create({
      model: "gpt-4o-mini",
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
      // console.debug("I got options, I can pass them like Stockton!\n", options);
      if (options.file) {
        try {
          const file = await fsPromises.readFile(input, "utf8");
          // console.log("Nice file you got there...\n", file);
          console.debug("typeof file", typeof file);
          summary = await summarizeText(file, options.pirate);
        } catch (error) {
          console.error("We ain't summarized s**t!\n", error);
          process.exit(1);
        }
      } else {
        summary = await summarizeText(input, options.pirate);
      }

      console.log(`##################\n\n${summary}\n\n##################`);

      setTimeout(() => {
        console.log("\n\nMr. Summarizer has completed summary job.\n\n");
        process.exit(0);
      }, 1000);
    });

  program.parse();
}

init();
