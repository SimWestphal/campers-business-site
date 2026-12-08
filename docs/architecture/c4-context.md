# C4 Level 1: System Context

```mermaid
C4Context
  title System Context: campers-business-site

  Person(guest, "Guest", "Searches and books campers")
  Person(host, "Host", "Lists and manages campers")
  System(app, "campers-business-site", "Web app on AWS")
  System_Ext(mail, "E-mail", "Amazon SES / notifications")

  Rel(guest, app, "Uses", "HTTPS")
  Rel(host, app, "Uses", "HTTPS")
  Rel(app, mail, "Sends e-mails")
```
