# VS Code Extensions Setup

This document outlines the recommended VS Code extensions for the Next.js debugging application project to ensure a consistent and productive development environment across the team.

## Overview

The project includes a `.vscode/extensions.json` file that automatically suggests essential extensions when team members open the project in VS Code. This helps maintain code quality, consistency, and improves the overall development experience.

## Installation

When you open this project in VS Code for the first time, you'll see a notification asking if you want to install the recommended extensions. Click "Install All" to get started quickly.

Alternatively, you can:
1. Open VS Code
2. Go to the Extensions view (`Ctrl+Shift+X` or `Cmd+Shift+X`)
3. Type `@recommended` in the search box
4. Install the extensions listed under "Workspace Recommendations"

## Essential Extensions

### Code Quality & Formatting
- **ESLint** (`dbaeumer.vscode-eslint`)
  - Provides real-time linting for JavaScript and TypeScript
  - Integrates with the project's ESLint configuration
  - Helps catch errors and maintain code standards

- **Prettier** (`esbenp.prettier-vscode`)
  - Automatic code formatting on save
  - Ensures consistent code style across the team
  - Supports JavaScript, TypeScript, JSON, and more

- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)
  - Auto-completion for Tailwind CSS classes
  - Hover previews for CSS properties
  - Syntax highlighting for Tailwind directives

### TypeScript & React Development
- **TypeScript Next** (`ms-vscode.vscode-typescript-next`)
  - Enhanced TypeScript language support
  - Better IntelliSense and error detection
  - Latest TypeScript features and improvements

- **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`)
  - Comprehensive React code snippets
  - Speeds up component creation
  - Includes hooks, lifecycle methods, and more

- **Auto Rename Tag** (`formulahendry.auto-rename-tag`)
  - Automatically renames paired HTML/JSX tags
  - Saves time when refactoring components
  - Prevents mismatched tag errors

### Git Integration
- **GitLens** (`eamodio.gitlens`)
  - Enhanced Git capabilities within VS Code
  - Blame annotations, commit history, and repository insights
  - Helps track changes and collaborate effectively

- **GitHub Pull Requests and Issues** (`github.vscode-pull-request-github`)
  - Manage GitHub pull requests directly in VS Code
  - Review code changes without leaving the editor
  - Create and manage issues

- **GitHub Actions** (`github.vscode-github-actions`)
  - View and manage GitHub Actions workflows
  - Monitor CI/CD pipeline status
  - Debug workflow runs

## Development Tools

### File Management & Navigation
- **Path IntelliSense** (`christian-kohler.path-intellisense`)
  - Auto-completion for file paths in imports
  - Reduces typos in file references
  - Supports relative and absolute paths

- **npm IntelliSense** (`christian-kohler.npm-intellisense`)
  - Auto-completion for npm modules in import statements
  - Shows available packages and versions
  - Speeds up dependency management

### Performance & Analysis
- **Import Cost** (`wix.vscode-import-cost`)
  - Displays the size of imported packages inline
  - Helps identify heavy dependencies
  - Useful for bundle size optimization

- **Bundle Analyzer Integration**
  - Works with the project's `@next/bundle-analyzer` setup
  - Run `npm run analyze` to generate bundle reports
  - Identify optimization opportunities

### Docker Support
- **Docker** (`ms-azuretools.vscode-docker`)
  - Syntax highlighting for Dockerfile and docker-compose.yml
  - IntelliSense for Docker commands
  - Container management capabilities

- **Remote - Containers** (`ms-vscode-remote.remote-containers`)
  - Develop inside Docker containers
  - Consistent development environment
  - Isolate project dependencies

### Debugging
- **JavaScript Debugger** (`ms-vscode.js-debug`)
  - Advanced debugging capabilities for Node.js and browsers
  - Breakpoint management and step-through debugging
  - Integrated with Next.js development server

- **Sentry** (`sentry.sentry-vscode`)
  - Integration with the project's Sentry error tracking
  - View errors and performance data in VS Code
  - Quick navigation to error sources

## Workspace Settings

The project includes a comprehensive `.vscode/settings.json` file that automatically configures VS Code for optimal development experience. These settings are applied automatically when you open the workspace and work alongside the recommended extensions.

### Key Configuration Areas

**✅ Auto-Save & Format-on-Save**
- Auto-save enabled on focus change
- Format on save, paste, and type enabled
- ESLint auto-fix on save
- Automatic import organization and sorting

**✅ Formatting Standards**
- 2-space indentation for consistency
- Single quotes preferred
- Trailing commas for ES5 compatibility
- 80-character line width with 120-character ruler
- LF line endings for cross-platform compatibility

**✅ TypeScript Optimization**
- Enhanced IntelliSense and auto-imports
- Inlay hints for better code understanding
- Automatic import updates when moving files
- Function completion suggestions

**✅ File Associations**
- Proper language detection for config files
- Docker and environment file recognition
- TypeScript React (.tsx) file handling

## Configuration Notes

### Prettier Setup
The workspace settings automatically configure Prettier with the following defaults:
- Single quotes for strings
- 2-space tab width
- Semicolons enabled
- Trailing commas (ES5)
- Arrow function parentheses avoided when possible

**No manual setup required** - the workspace settings handle everything automatically!

### ESLint Configuration
ESLint is configured with `eslint-config-next` for Next.js best practices. The extension will automatically detect the configuration and provide real-time feedback.

### TypeScript Integration
The project uses TypeScript with strict mode enabled. The TypeScript extension provides:
- Real-time error checking
- Auto-imports and refactoring
- IntelliSense for Next.js APIs

## Troubleshooting

### Extensions Not Loading
If recommended extensions don't appear:
1. Ensure you're in the project root directory
2. Check that `.vscode/extensions.json` exists
3. Reload VS Code window (`Ctrl+Shift+P` → "Reload Window")

### Conflicting Extensions
Some extensions may conflict with the recommended ones. The configuration includes `unwantedRecommendations` to prevent common conflicts:
- Older TypeScript extensions
- Conflicting formatters like Beautify

### Performance Issues
If VS Code becomes slow with many extensions:
1. Disable unused extensions
2. Use workspace-specific extension settings
3. Consider using VS Code profiles for different project types

## Additional Resources

- [VS Code Extension Marketplace](https://marketplace.visualstudio.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint Configuration](https://eslint.org/docs/user-guide/configuring/)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)

## Contributing

When adding new extensions to the project:
1. Test the extension thoroughly
2. Update this documentation
3. Consider the impact on team productivity
4. Ensure compatibility with existing tools