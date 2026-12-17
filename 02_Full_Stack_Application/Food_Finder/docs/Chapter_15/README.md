# Authentication with GitHub OAuth

## 1. Overview

This chapter focuses on implementing and validating GitHub OAuth authentication in the Food Finder full-stack application using NextAuth.js.

Authenticated users can access their personal wishlists, add and remove restaurants, and securely sign out.

## 2. Learning Objectives

- Understand OAuth authentication.
- Configure a GitHub OAuth application.
- Integrate GitHub authentication with NextAuth.js.
- Manage authenticated user sessions.
- Implement authentication-dependent frontend components.
- Validate authenticated wishlist operations.
- Diagnose and resolve OAuth callback errors.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| NextAuth.js 4.18.8 | Authentication and session management |
| GitHub OAuth | External authentication provider |
| TypeScript | Type-safe development |
| MongoDB | Persistent data storage |
| GraphQL | Wishlist queries and mutations |
| Node.js 18.20.8 | JavaScript runtime |
| Docker | Supporting development services |

## 4. GitHub OAuth Configuration

The GitHub OAuth application was configured using the following local development URLs:

- Homepage: `http://localhost:3002`
- Authorization callback: `http://localhost:3002/api/auth/callback/github`


## 5. Authentication Workflow

1. The user selects Continue with GitHub.
2. NextAuth redirects the user to GitHub.
3. The user authorizes the application.
4. GitHub redirects the user to the authentication callback.
5. NextAuth establishes an authenticated session.
6. The application displays the authenticated user interface.
7. The user can manage their personal wishlist.

## 6. OAuth Troubleshooting

During implementation, GitHub authentication initially failed with the following errors:

- `issuer must be configured on the issuer`
- `iss mismatch, expected https://github.com, got: https://github.com/login/oauth`

The issue was resolved by explicitly configuring the GitHub provider issuer:

`issuer: "https://github.com/login/oauth",`



## 7. Functional Testing

| Test | Result |
|---|---|
| GitHub OAuth authorization | Passed |
| GitHub sign-in | Passed |
| Authenticated session retrieval | Passed |
| Personalized homepage | Passed |
| Personal wishlist retrieval | Passed |
| Add restaurant to wishlist | Passed |
| Remove restaurant from wishlist | Passed |
| Sign-out | Passed |
| Empty session after sign-out | Passed |
| Guest interface | Passed |
| Production build | Passed |
| TypeScript validation | Passed |

## 8. Visual Documentation

### 8.1 GitHub OAuth Authorization

![GitHub OAuth authorization](screenshots/01-github-authorization.png)

### 8.2 Successful GitHub Sign-in

![Authenticated homepage](screenshots/02-github-signin-success.png)

### 8.3 Authenticated Session

![Authenticated session response](screenshots/03-authenticated-session.png)

### 8.4 Personal Wishlist

![Authenticated wishlist](screenshots/04-authenticated-wishlist.png)

### 8.5 Wishlist Removal

![Restaurant removed from wishlist](screenshots/05-wishlist-removal.png)

### 8.6 Successful Sign-out

![Successful sign-out](screenshots/06-signout-success.png)

### 8.7 Empty Session

![Empty session after sign-out](screenshots/07-empty-session.png)

### 8.8 Guest Location Details

![Unauthenticated restaurant details](screenshots/08-guest-location-details.png)

### 8.9 Production Build and TypeScript Validation

![Successful production build](screenshots/09-production-build.png)

## 9. Build Verification

The application was successfully validated using:

`npm run build`

`npx --no-install tsc --noEmit`

Both commands completed with exit code 0.

The shared first-load JavaScript size was approximately 90 kB.

## 10. Security Considerations

- OAuth credentials are stored in environment variables.
- The `.env.local` file is excluded from Git.
- Authentication secrets and access tokens must not be committed.
- Wishlist modifications require authentication and user authorization.
- Signing out clears the active application session.
- Sensitive information should be removed from documentation screenshots.

## 11. Current Limitations

- Wishlist pages remain publicly readable when their URLs are known.
- The application uses older authentication dependencies that should be reviewed before production deployment.
- Local authentication testing does not constitute a comprehensive security audit.

## 12. Lessons Learned

This chapter provided practical experience with OAuth authentication, session management, identity-dependent frontend rendering, protected GraphQL operations, and authentication troubleshooting.

Resolving the issuer mismatch demonstrated the importance of validating authentication provider configuration and understanding OAuth callback errors.

## 13. Conclusion

GitHub OAuth authentication was successfully configured and tested in the Food Finder application. Authenticated users can manage their personal wishlists, while unauthenticated users can browse restaurant information without access to wishlist modification controls.

The application passed production build and TypeScript validation.