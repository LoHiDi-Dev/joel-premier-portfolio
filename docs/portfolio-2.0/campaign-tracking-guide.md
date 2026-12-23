# Campaign tracking guide

Use standard UTM parameters on the existing production domain.

Example:

`https://joel-premier-portfolio.vercel.app/?utm_source=application&utm_medium=portfolio&utm_campaign=company-role`

Recommended fields:

- `utm_source` – channel, such as `application`, `linkedin`, or `email`
- `utm_medium` – medium, such as `portfolio` or `outreach`
- `utm_campaign` – opaque campaign label, such as `company-role`
- `utm_content` – optional creative or destination label
- `utm_term` – optional extra identifier

Do not put a recruiter name, email, phone number, or other personal information in the URL.

## Owner workflow

1. Choose the destination page.
2. Add UTM parameters that identify the outreach channel and campaign.
3. Copy the URL into the application or outreach.
4. Review UTM and page-view reporting in Vercel Web Analytics.

A campaign visit means that specific tagged link was used. It does not identify the visitor or prove employment at a named company.
