# Business Logic Services Directory

This folder is for complex business logic, external API integrations, or heavy database operations.

## Rule of Thumb
If a route in `app/api/` requires more than 10-15 lines of code or needs to be shared across multiple endpoints, pull that logic out into a function or class in this folder.

Examples of things that go here:
- Sending emails via an SMTP service.
- Calling external AI APIs (OpenAI, Anthropic).
- Generating PDF reports.
- Complex data parsing or machine learning tasks.
