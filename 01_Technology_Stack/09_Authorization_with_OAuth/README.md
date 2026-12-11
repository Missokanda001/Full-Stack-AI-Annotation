
# Authorization with OAuth

## Overview

This chapter explores authentication, authorization,
OAuth 2.0, authorization codes, access tokens,
permission scopes, and protected resources.

The project implements a reusable PowerShell client
for Exercise 9: Access a Protected Resource.

## Learning Objectives

- Understand authentication and authorization.
- Understand OAuth roles and authorization flows.
- Request an authorization code.
- Validate the callback URL and state parameter.
- Exchange an authorization code for an access token.
- Access protected resources using Bearer authentication.
- Handle credentials without hardcoding secrets.
- Understand HTTP 401, 302, and 200 responses.


## Requirements

- Windows PowerShell
- Internet connection
- Registered account on the textbook OAuth server
- Registered OAuth client credentials

## OAuth Server

Base URL:
https://www.usemodernfullstack.dev

Endpoints:

- POST /oauth/authenticate
- POST /oauth/access_token
- GET /protected/resource

Callback URL:
http://localhost:3000/oauth/callback

Requested scope: read

## Running the Experiment

From the Chapter 9 directory, execute:

    powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\scripts\oauth-experiment.ps1"

Enter the registered client ID, client secret,
username, and password when prompted.

Credentials are not hardcoded in the source code.

## Authorization Workflow

1. Request the protected resource without a token.
2. Verify HTTP 401 Unauthorized.
3. Generate a random state parameter.
4. Request an authorization code.
5. Verify HTTP 302 Redirect.
6. Validate the callback URL and state.
7. Exchange the authorization code for an access token.
8. Request the protected resource using the Bearer token.
9. Verify HTTP 200 OK and the secured page heading.

## Experimental Results

Both manual and automated OAuth experiments succeeded.

| Test | Result |
|---|---|
| PowerShell syntax errors | 0 |
| Unauthorized request | HTTP 401 |
| Authorization request | HTTP 302 |
| Callback validation | Passed |
| State validation | Passed |
| Authorization code received | True |
| Access token received | True |
| Token type | Bearer |
| Token lifetime | 3599 seconds |
| Permission scope | read |
| Protected resource | HTTP 200 |
| Secured page verification | Passed |

## Application to AI Annotation Platforms

OAuth can support delegated access to protected
resources within an AI annotation platform.

Potential application roles include:

- Annotator: access assigned annotation tasks.
- Reviewer: review and validate annotations.
- Researcher: access authorized datasets.
- Administrator: manage users and permissions.

These roles are proposed application-level permissions.
They are not implemented in this experiment.

## Security Considerations

The implementation is an educational experiment.

Production applications should use maintained OAuth
libraries, provider-hosted authentication, PKCE,
secure token storage, and server-side authorization.

OAuth provides delegated authorization. OpenID Connect
can be used when identity authentication is required.

See docs/security-considerations.md for further details.

