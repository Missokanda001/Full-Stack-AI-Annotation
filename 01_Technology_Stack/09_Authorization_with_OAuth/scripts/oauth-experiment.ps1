
# Chapter 9: Authorization with OAuth
# Exercise 9: Access a Protected Resource
# Educational OAuth authorization code experiment

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Net.Http
Add-Type -AssemblyName System.Web

# ==========================================
# 1. Configuration
# ==========================================

$baseUrl = "https://www.usemodernfullstack.dev"
$redirectUri = "http://localhost:3000/oauth/callback"

$resourceUrl = "$baseUrl/protected/resource"
$authorizationUrl = "$baseUrl/oauth/authenticate"
$tokenUrl = "$baseUrl/oauth/access_token"

$handler = New-Object System.Net.Http.HttpClientHandler
$handler.AllowAutoRedirect = $false

$http = [System.Net.Http.HttpClient]::new($handler)
$http.Timeout = [TimeSpan]::FromSeconds(30)

$form = $null
$tokenForm = $null
$content = $null
$tokenContent = $null

try {

    Write-Host ""
    Write-Host "CHAPTER 9: OAUTH AUTHORIZATION" -ForegroundColor Cyan
    Write-Host "================================"
    Write-Host ""

    # ==========================================
    # 2. Collect credentials
    # ==========================================

    $clientId = (Read-Host "Paste your Client ID").Trim()
    $clientSecret = Read-Host "Paste your Client Secret" -AsSecureString

    $username = Read-Host "Enter your username"
    $password = Read-Host "Enter your password" -AsSecureString

    if (
        [string]::IsNullOrWhiteSpace($clientId) -or
        [string]::IsNullOrWhiteSpace($username) -or
        $clientSecret.Length -eq 0 -or
        $password.Length -eq 0
    ) {
        throw "All credentials are required."
    }

    # ==========================================
    # 3. Test unauthorized access
    # ==========================================

    Write-Host ""
    Write-Host "[1/5] Testing unauthorized access..."

    $unauthorizedResponse = $http.GetAsync(
        $resourceUrl
    ).GetAwaiter().GetResult()

    $unauthorizedStatus = [int]$unauthorizedResponse.StatusCode
    $unauthorizedResponse.Dispose()

    if ($unauthorizedStatus -ne 401) {
        throw "Expected HTTP 401, received $unauthorizedStatus."
    }

    Write-Host "PASS: 401 Unauthorized" -ForegroundColor Green

    # ==========================================
    # 4. Request authorization code
    # ==========================================

    Write-Host ""
    Write-Host "[2/5] Requesting authorization code..."

    $state = [guid]::NewGuid().ToString("N")

    $form = New-Object 'System.Collections.Generic.Dictionary[string,string]'

    $form.Add("response_type", "code")
    $form.Add("client_id", $clientId)
    $form.Add("state", $state)
    $form.Add("scope", "read")
    $form.Add("redirect_uri", $redirectUri)
    $form.Add("username", $username)
    $form.Add(
        "password",
        [System.Net.NetworkCredential]::new("", $password).Password
    )

    $content = [System.Net.Http.FormUrlEncodedContent]::new($form)

    $http.DefaultRequestHeaders.Accept.Clear()
    $http.DefaultRequestHeaders.Accept.ParseAdd("text/html")

    $authResponse = $http.PostAsync(
        $authorizationUrl,
        $content
    ).GetAwaiter().GetResult()

    $authorizationStatus = [int]$authResponse.StatusCode
    $location = [string]$authResponse.Headers.Location

    $authResponse.Dispose()
    $form.Clear()
    $content.Dispose()
    $content = $null

    if ($authorizationStatus -ne 302) {
        throw "Authorization failed. HTTP $authorizationStatus."
    }

    if ([string]::IsNullOrWhiteSpace($location)) {
        throw "Missing redirect location."
    }

    Write-Host "PASS: 302 Redirect" -ForegroundColor Green

    # ==========================================
    # 5. Validate callback and state
    # ==========================================

    Write-Host ""
    Write-Host "[3/5] Validating authorization response..."

    $callback = [uri]$location

    if (-not $callback.IsAbsoluteUri) {
        throw "Invalid callback URL."
    }

    if (
        $callback.GetLeftPart([System.UriPartial]::Path) -cne
        $redirectUri
    ) {
        throw "Unexpected callback URL."
    }

    $query = [System.Web.HttpUtility]::ParseQueryString(
        $callback.Query
    )

    if ($query["state"] -cne $state) {
        throw "State verification failed."
    }

    $authorizationCode = $query["code"]

    if ([string]::IsNullOrWhiteSpace($authorizationCode)) {
        throw "Authorization code was not received."
    }

    Write-Host "PASS: Callback verified" -ForegroundColor Green
    Write-Host "PASS: State verified" -ForegroundColor Green
    Write-Host "PASS: Authorization code received" -ForegroundColor Green

    # ==========================================
    # 6. Exchange code for access token
    # ==========================================

    Write-Host ""
    Write-Host "[4/5] Exchanging authorization code..."

    $credentialPair = "${clientId}:" +
        [System.Net.NetworkCredential]::new("", $clientSecret).Password

    $encodedCredentials = [Convert]::ToBase64String(
        [System.Text.Encoding]::UTF8.GetBytes($credentialPair)
    )

    Remove-Variable credentialPair

    $tokenForm = New-Object 'System.Collections.Generic.Dictionary[string,string]'

    $tokenForm.Add("grant_type", "authorization_code")
    $tokenForm.Add("code", $authorizationCode)
    $tokenForm.Add("redirect_uri", $redirectUri)

    $tokenContent = [System.Net.Http.FormUrlEncodedContent]::new(
        $tokenForm
    )

    $http.DefaultRequestHeaders.Accept.Clear()
    $http.DefaultRequestHeaders.Accept.ParseAdd("application/json")

    $http.DefaultRequestHeaders.Authorization =
        [System.Net.Http.Headers.AuthenticationHeaderValue]::new(
            "Basic",
            $encodedCredentials
        )

    $tokenHttpResponse = $http.PostAsync(
        $tokenUrl,
        $tokenContent
    ).GetAwaiter().GetResult()

    $http.DefaultRequestHeaders.Authorization = $null

    $tokenStatus = [int]$tokenHttpResponse.StatusCode

    if ($tokenStatus -ne 200) {
        $tokenHttpResponse.Dispose()
        throw "Token exchange failed. HTTP $tokenStatus."
    }

    $tokenResponse = $tokenHttpResponse.Content.ReadAsStringAsync(
    ).GetAwaiter().GetResult() | ConvertFrom-Json

    $tokenHttpResponse.Dispose()
    $tokenForm.Clear()
    $tokenContent.Dispose()
    $tokenContent = $null

    $accessToken = $tokenResponse.access_token

    if ([string]::IsNullOrWhiteSpace($accessToken)) {
        throw "Access token was not received."
    }

    if ($tokenResponse.token_type -ne "Bearer") {
        throw "Unexpected token type."
    }

    if ($tokenResponse.scope -ne "read") {
        throw "Unexpected permission scope."
    }

    Write-Host "PASS: Access token received" -ForegroundColor Green
    Write-Host "Token type: $($tokenResponse.token_type)"
    Write-Host "Expires in: $($tokenResponse.expires_in) seconds"
    Write-Host "Scope: $($tokenResponse.scope)"

    # ==========================================
    # 7. Access protected resource
    # ==========================================

    Write-Host ""
    Write-Host "[5/5] Accessing protected resource..."

    $http.DefaultRequestHeaders.Accept.Clear()
    $http.DefaultRequestHeaders.Accept.ParseAdd("text/html")

    $http.DefaultRequestHeaders.Authorization =
        [System.Net.Http.Headers.AuthenticationHeaderValue]::new(
            "Bearer",
            $accessToken
        )

    $protectedResponse = $http.GetAsync(
        $resourceUrl
    ).GetAwaiter().GetResult()

    $protectedStatus = [int]$protectedResponse.StatusCode

    if ($protectedStatus -ne 200) {
        $protectedResponse.Dispose()
        throw "Protected resource returned HTTP $protectedStatus."
    }

    $protectedHtml = $protectedResponse.Content.ReadAsStringAsync(
    ).GetAwaiter().GetResult()

    $protectedResponse.Dispose()

    $securedPage = $protectedHtml -match '<h1>This page is secured.</h1>'

    if (-not $securedPage) {
        throw "Expected secured page heading was not found."
    }

    Write-Host "PASS: 200 OK" -ForegroundColor Green
    Write-Host "PASS: Secured page verified" -ForegroundColor Green

    # ==========================================
    # 8. Sanitized experimental summary
    # ==========================================

    Write-Host ""
    Write-Host "================================" -ForegroundColor Cyan
    Write-Host "EXPERIMENT COMPLETED SUCCESSFULLY" -ForegroundColor Green
    Write-Host "================================" -ForegroundColor Cyan

    [PSCustomObject]@{
        UnauthorizedStatus    = $unauthorizedStatus
        AuthorizationStatus   = $authorizationStatus
        CallbackVerified      = $true
        StateVerified         = $true
        AccessTokenReceived   = $true
        TokenType             = $tokenResponse.token_type
        ExpiresIn             = $tokenResponse.expires_in
        Scope                 = $tokenResponse.scope
        ProtectedStatus       = $protectedStatus
        SecuredPageVerified   = $securedPage
    }

} catch {

    Write-Host ""
    Write-Host "EXPERIMENT FAILED" -ForegroundColor Red
    Write-Host "Check the last completed stage and your registration."
    exit 1

} finally {

    # Remove sensitive data and release HTTP resources

    if ($form) { $form.Clear() }
    if ($tokenForm) { $tokenForm.Clear() }
    if ($content) { $content.Dispose() }
    if ($tokenContent) { $tokenContent.Dispose() }

    $http.DefaultRequestHeaders.Authorization = $null
    $http.Dispose()

    Remove-Variable -Name @(
        "clientSecret",
        "password",
        "authorizationCode",
        "accessToken",
        "tokenResponse",
        "encodedCredentials",
        "credentialPair",
        "protectedHtml",
        "location",
        "callback",
        "query"
    ) -ErrorAction SilentlyContinue
}
