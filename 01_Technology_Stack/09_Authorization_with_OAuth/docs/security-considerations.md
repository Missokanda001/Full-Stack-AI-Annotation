
# OAuth Security Considerations

## 1. State Validation

The state parameter helps associate an authorization
response with the original authorization request.

The client rejects responses containing an
unexpected state value.

## 2. Callback Validation

The callback URL is checked before exchanging the
authorization code for an access token.

Unexpected callback destinations are rejected.

## 3. Access Token Protection

Access tokens are transmitted through the HTTP
Authorization header using the Bearer scheme.

Tokens must not be placed in URLs, public logs,
or source control.

## 4. Token Expiration

The observed access token lifetime was 3599 seconds.

Expired tokens should no longer grant access.

Refresh tokens require additional protection and
appropriate revocation mechanisms.

Token expiration and refresh behavior were not
independently tested in this experiment.

## 5. HTTPS

The remote authorization and resource endpoints
use HTTPS.

The localhost callback uses HTTP for the educational
development environment.

## 6. Principle of Least Privilege

The experiment requests the read permission scope.

Production applications should request only the
permissions necessary to perform their intended tasks.

## 7. Git Security

The .gitignore file excludes common credential files,
environment variables, logs, and raw HTTP responses.

Git ignore rules do not protect secrets accidentally
embedded in tracked files.

Source files must be reviewed before committing.

## 8. Production Limitations

This implementation is intended for educational use.

A production implementation should include:

- Maintained OAuth and OpenID Connect libraries
- Provider-hosted authentication
- PKCE
- Secure session management
- Secure token storage
- Token revocation and refresh handling
- Server-side authorization checks
- Rate limiting
- Sanitized security logging
- Automated negative security tests

## 9. Credential Exposure

Sensitive response data was inadvertently displayed
during the manual experiment.

The automated implementation avoids displaying
the raw protected-resource response.

Removing PowerShell variables does not revoke
credentials or guarantee secure memory erasure.

Exposed client secrets and tokens should be rotated
or revoked. Exposed account credentials should be
changed where appropriate.

Credential rotation and revocation have not been
independently verified.

## Conclusion

Successful authorization does not automatically
establish that an application is secure.

Security requires continuous validation, appropriate
access controls, and careful credential management.
