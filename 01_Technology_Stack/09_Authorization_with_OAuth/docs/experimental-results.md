
# OAuth Experimental Results

Authorization with OAuth

Exercise: Access a Protected Resource

Environment: Windows PowerShell and Visual Studio Code

## Objective

Verify that a protected resource rejects unauthorized
requests and grants access when a valid OAuth access
token is provided.

## Experiment 1: Manual OAuth Authorization

| Operation | Observed Result |
|---|---|
| Request without access token | HTTP 401 |
| Authorization request | HTTP 302 |
| Authorization code received | True |
| State validation | True |
| Access token received | True |
| Token type | Bearer |
| Token expiration | 3599 seconds |
| Scope | read |
| Authorized resource request | HTTP 200 |
| Secured page verification | True |

Result: PASS

## Experiment 2: Automated OAuth Authorization

Script: scripts/oauth-experiment.ps1

### Runtime Validation

| Stage | Expected Result | Observed Result |
|---|---|---|
| Unauthorized access | 401 | 401 |
| Authorization request | 302 | 302 |
| Callback verification | True | True |
| State verification | True | True |
| Authorization code received | True | True |
| Access token received | True | True |
| Token type | Bearer | Bearer |
| Permission scope | read | read |
| Protected resource access | 200 | 200 |
| Secured page verification | True | True |

All five runtime stages passed.

## Troubleshooting

### Authorization Request Failure

The initial automated runtime attempt failed during
the authorization request.

The subsequent attempt used the registered lowercase
username and succeeded.

Username case sensitivity is a likely explanation,
although the exact server-side failure reason was
not independently confirmed.

### PowerShell Execution Restrictions

A process-level execution policy was used to run
the script without permanently changing the system
execution policy.

### Sensitive Response Handling

The automated script verifies the expected HTML
heading without printing the complete response body.

No real credentials or token values are included
in this experimental report.

## Conclusion

The manual and automated experiments demonstrate
successful OAuth authorization and protected
resource access.

