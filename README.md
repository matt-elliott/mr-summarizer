# MR Summarizer

_You know I always have coffee while summarizing text!!_

MR Summarizer is a Command-Line Interface (CLI) application built with Node.js that allows users to summarize text quickly and efficiently.

## Features

- Summarize large blocks of text into concise summaries.
- Accept input from files or directly via the command line.
- Configurable summary length.
- Lightweight and easy to use.

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/mr-summarizer.git
cd mr-summarizer
```

2. Install dependencies:

```bash
npm install
```

3. Make the CLI globally available:

```bash
npm install -g
```

**For local Development**

```bash
npm link
```

When Done:

```bash
npm unlink
```

4. Set up ENV file
   You will need to add a .env file with your OpenAI (or whatever AI Service you use) API Key(s) so you can prompt the AI for an answer. If you do not choose to use OpenAI you will need to update the "summarizeText" function. Otherwise, enjoy.
   And no, you cannot have my API Key!

## Usage

### Summarize Text from the Command Line

You can pass text directly to the CLI:

```bash
mrsummarizer "Your long text here..."
```

### Summarize Text from a File

Provide a file path to summarize its content:

```bash
mrsummarizer -f /path/to/your/file.txt
```

### Summarize in PIRATE MODE!

```bash
mrsummarizer -fp <inputText>
```

## Options

| Option         | Description                    |
| -------------- | ------------------------------ |
| `-f, --file`   | Path to the input file         |
| `-p, --pirate` | Boolean to enable Pirate Mode! |
| `-h, --help`   | Display help information       |

## Example

```bash
mr-summarizer -f example.txt -p
```

This command summarizes the content of `example.txt` using Pirate Mode, Yarr!

## License

This project is licensed under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Acknowledgments

- Built with Node.js.
- Inspired by the need for quick and efficient text summarization.
- Naming inspired by my coffee maker and SpaceBalls!
