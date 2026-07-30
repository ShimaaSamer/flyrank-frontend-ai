# AI-Assisted Workflow Comparison

## Overview

For this assignment, I implemented the same React settings form using two different AI-assisted workflows. The goal was to compare the quality of the generated code, the review effort, and the overall development experience.

---

## Round 1 – Vague Prompt

In the first round, I used a very short prompt asking the AI to create a React settings form with validation. I intentionally provided almost no context about the project structure, coding style, accessibility requirements, or verification steps.

The generated result was functional and included basic validation such as required fields, email validation, password confirmation, a notification checkbox, and a theme selector. However, the implementation required manual review because some design choices were inconsistent with the project structure and the validation logic could have been more organized.

---

## Round 2 – Structured Prompt

In the second round, I started a fresh AI session and used a detailed prompt. I included the project context, referenced the existing files, specified the required validation rules, requested accessible form elements, and instructed the AI to verify the implementation by running the production build.

The generated solution was cleaner, easier to read, and followed a more consistent structure. Labels, validation messages, and the overall layout were better organized. The AI also confirmed that the project built successfully using `npm run build`.

---

## Comparison

The structured workflow produced code that required less manual cleanup and was easier to understand. Although writing the prompt took a little longer, it reduced the overall review time and produced a higher-quality result.

The vague prompt generated a working solution quickly but left more decisions to the AI, resulting in additional manual corrections.

---

## AI Mistake I Caught

One issue I noticed during review was that some UI choices and validation behavior did not completely match the project expectations. I reviewed the generated code, tested the form manually, and confirmed that the final implementation behaved correctly before committing the changes.

---

## Lessons Learned

This exercise showed that detailed prompts significantly improve AI-generated code quality. Providing clear requirements, project context, verification steps, and expected behavior helps reduce review effort and leads to a more reliable implementation.