# Contributing to Skip The Bot

We welcome contributions from the community! Whether you're adding new companies, improving the UI, or fixing bugs, your help makes Skip The Bot better for everyone.

## How to Contribute

### Adding or Updating a Company

1. Open `src/data/companies.json`
2. Add or edit a company entry following this schema:
   ```json
   {
     "id": "unique-id",
     "name": "Company Name",
     "category": "category",
     "domain": "www.example.com",
     "phone": "+1-800-XXX-XXXX",
     "trick": "Press 0 or say 'agent' after the greeting",
     "notes": "Sometimes you need to wait for the menu",
     "avgHoldTime": "5-10 minutes"
   }
   ```
3. Ensure your entry follows the schema exactly

### Branch Naming

- Features: `feature/your-feature-name`
- Fixes: `fix/your-fix-name`

### Before Submitting a PR

1. Run linting to catch any issues:
   ```bash
   npm run lint
   ```

2. Build the project to ensure no errors:
   ```bash
   npm run build
   ```

3. Test locally:
   ```bash
   npm run dev
   ```

### Pull Request Process

1. Create a clear, descriptive PR title
2. Include a detailed description of what you changed and why
3. Link to any related issues (e.g., "Closes #42")
4. Ensure all checks pass (lint, build, tests)
5. Be responsive to feedback and ready to make adjustments

## License

All contributions are made under the MIT License. By contributing, you agree that your contributions will be licensed under the same license.

Thank you for helping Skip The Bot reach more people!
