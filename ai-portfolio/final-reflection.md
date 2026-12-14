# Final AI Engineering Reflection

**Jesus Gomez Vasquez**  
**CIS 3610 — Web Design and Development**  
**Fall 2026**

Throughout this semester, I used ChatGPT, Google Gemini, and Google AI Studio to help develop the Neighborhood Listing Platform. Since I completed the project independently, these tools helped me work through different stages of development, including planning, programming, testing, debugging, and deployment. One of the most important things I learned was that using AI does not remove my responsibility as a developer. I still need to understand the code, verify its functionality, and determine whether the recommendations are appropriate for the project.

## 1. Most Useful AI Tool

ChatGPT was the most useful tool for my project because it helped me throughout the development process. I used it to understand assignment requirements, organize development tasks, troubleshoot errors, and work through database configurations. Breaking complicated tasks into smaller steps made the project easier to manage.

Gemini was useful for comparing recommendations and reviewing accessibility requirements. Google AI Studio helped me explore voice-agent behavior and factual marketing content. Each tool had different strengths, but ChatGPT was the one I relied on most consistently.

## 2. Where AI Saved Time

AI saved me time when troubleshooting programming errors and learning unfamiliar technologies. Working with Next.js, TypeScript, Supabase, and database migrations required me to understand how several technologies worked together.

Instead of spending extended periods trying to identify an error, I could provide the relevant output and examine possible explanations. AI also helped organize documentation, identify potential security concerns, and develop testing procedures.

This was especially helpful because I was completing the project independently while managing my other courses. However, the time saved depended on whether the recommendations were accurate and applicable to my implementation.

## 3. Additional Work and Risks

AI sometimes recommended more features or dependencies than were necessary. During the initial application-shell assignment, Gemini proposed a larger architecture than the assignment required. Implementing everything would have increased the complexity of the project without providing an immediate benefit.

Another risk was assuming that generated code would work without testing. A response could appear technically correct but still fail because of differences in dependencies, database permissions, or the existing application structure.

I learned to provide more context and avoid making unnecessary changes to functionality that was already working.

## 4. Incorrect and Unnecessary Recommendations

One important example involved the additional dependencies and architecture proposed during the initial development stage. I decided to use a smaller application structure because it better matched the assignment requirements.

A more serious potential risk involved treating AI-generated marketing recommendations as actual stakeholder approval. AI could review promotional content and identify unsupported claims, but it could not authorize publication on behalf of a real business.

I preserved the distinction between draft content and approved content. The application requires approval information before displaying database-managed marketing copy. This prevents an AI recommendation from automatically becoming an authorized advertisement.

## 5. Testing and Trust

Testing changed how I approached AI-generated recommendations. I learned that a successful build does not necessarily mean an application is secure, accessible, or functioning correctly.

During the project, I used unit tests, browser tests, database authorization checks, and manual verification. The final local verification included 45 passing unit tests, three passing Playwright tests, and thirteen passing database role and privilege checks.

One example involved discovering excessive database permissions associated with sponsor impressions. Although row-level security was enabled, additional privileges needed to be removed. After implementing the correction, the impression-recording functionality was tested again.

These experiences taught me to trust reproducible evidence rather than an AI-generated explanation alone.

## 6. Credentials and Personal Information

Security was an important consideration because the application uses authentication, database services, and protected analytics.

I kept environment credentials separate from tracked source files and used server-only access for privileged database operations. The repository includes an environment-variable example without actual credentials.

I also implemented restrictions on database access so that users could not approve their own properties or promote themselves to administrator status. The analytics dashboard displays aggregate information instead of exposing private inquiry messages or caller information.

For the voice assistant, I included instructions that prohibit revealing credentials, inventing property facts, and sending follow-up messages without consent.

Although security checks were performed, I recognize that limited credential scanning and application testing do not guarantee complete security.

## 7. Improvements in Prompting

At the beginning of the semester, my prompts focused mainly on completing individual tasks. As the project became more complicated, I learned to provide more specific requirements and explain the existing implementation.

I began requesting verification steps, identifying which files were involved, and asking for explanations of proposed changes. I also learned to establish restrictions, such as not inventing test results, not exposing credentials, and not disabling security controls.

More specific prompts helped reduce unnecessary recommendations and made it easier to evaluate the responses. I also learned that preserving original prompts is important because reconstructing them later does not provide the same level of evidence.

## 8. Future Improvements

In a future project, I would maintain a more detailed AI interaction log from the beginning. I would record the exact prompts, model versions, rejected recommendations, test results, and related commits immediately after completing each task.

I would also dedicate more time to manual accessibility testing, user-acceptance testing, and production integration verification. Although the project was successfully deployed, some testing remains incomplete, including live telephony verification.

Overall, this project helped me understand that AI is a useful engineering tool when combined with independent judgment. The most valuable part of the experience was learning how to evaluate recommendations, identify limitations, and verify the functionality of the application before considering a task complete.