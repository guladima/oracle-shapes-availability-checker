# Oracle Checker

A simple Node.js CLI tool to check Oracle Cloud Infrastructure (OCI) compute capacity for specific shapes in your tenancy and compartment.

## Features

- Interactive selection of OCI Availability Domain
- Checks compute capacity for predefined instance shapes
- Uses official OCI Node.js SDK

## Requirements

- Node.js 22.18.0
- OCI account with API key configured
- `~/.oci/config` file with valid credentials

## Installation

1. Clone this repository:
   ```bash
   git clone <repo-url>
   cd oracle-checker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Ensure your `~/.oci/config` is set up and contains your credentials.
2. Run the script:
   ```bash
   node main.ts
   ```
3. Follow the prompt to select an availability domain. The tool will display compute capacity for the predefined shapes.

## Configuration

- The shapes to check are hardcoded in `main.ts` (see the `shapes` array). You can modify this array to check other shapes or configurations.

## Project Structure

- `main.ts` — Main entry point, contains all logic
- `package.json` — Project dependencies
- `tsconfig.json` — TypeScript configuration

## Troubleshooting

- Make sure your OCI config file is present and valid.
- If you see authentication or network errors, check your internet connection and credentials.
- For more detailed error output, add more logging in the `catch` block in `main.ts`.

## License

MIT
