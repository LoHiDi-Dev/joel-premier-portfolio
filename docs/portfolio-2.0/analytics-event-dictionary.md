# Analytics event dictionary

These events are sent through native Vercel Web Analytics `track()` calls.

| Event | Meaning | Does not mean |
|---|---|---|
| `portfolio_view` | Homepage was viewed | A unique person was identified |
| `case_study_open` | A professional case study was opened | The visitor finished reading |
| `case_study_engaged` | 15 seconds on page or 40% scroll depth | Recruiter intent is proven |
| `case_study_complete` | 80% scroll depth and at least 20 seconds | The case study was fully understood |
| `resume_view` | Online résumé page was viewed | The PDF was opened |
| `resume_download_click` | A download control was clicked | The file transfer completed |
| `contact_click` | A contact control was used | A message was sent |
| `email_click` | An email link was used | Email was delivered |
| `phone_click` | A telephone link was used | A call connected |
| `linkedin_click` | Reserved if a verified profile is added | – |
| `campaign_landing` | A URL with sanitized UTM parameters was used | The visitor's employer is known |

Allowed properties: `pageId`, `caseStudySlug`, `placement`, `utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm`, `deviceCategory`.
