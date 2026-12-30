# Iteration 1 Authentication Report

Date: 2026-12-30

| Scenario | Expected | Evidence |
|---|---:|---|
| Register success | 201 | register-success.png and register.json |
| Duplicate registration rejected | 409 | duplicate-registration-rejected.png and duplicate.json |
| Login success | 201 | login-success.png and login.json |
| Invalid login rejected | 401 | invalid-login-rejected.png and bad-login.json |

The screenshots were captured in a real ego-browser page against the Docker-served API. Tokens were redacted from the screenshot page.
