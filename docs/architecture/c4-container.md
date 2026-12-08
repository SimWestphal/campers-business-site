# C4 Level 2: Containers

<!-- Replace with the real architecture once decided (see ADRs). -->

```mermaid
C4Container
  title Containers: campers-business-site

  Person(user, "User")
  System_Boundary(aws, "AWS (eu-central-1)") {
    Container(web, "Frontend", "S3 + CloudFront", "Static web app")
    Container(api, "API", "API Gateway HTTP API", "REST endpoints")
    Container(fn, "Handlers", "Lambda (Node.js)", "Business logic")
    ContainerDb(db, "Data", "DynamoDB", "Campers, bookings, users")
    Container(auth, "Auth", "Cognito", "Sign-up, sign-in, JWT")
  }

  Rel(user, web, "Uses", "HTTPS")
  Rel(web, api, "Calls", "HTTPS + JWT")
  Rel(api, auth, "Validates JWT")
  Rel(api, fn, "Invokes")
  Rel(fn, db, "Reads/writes", "AWS SDK")
```
