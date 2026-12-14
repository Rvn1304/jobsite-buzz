# Deploy Cloudflare Tunnel
# Usage: ./deploy_tunnel.ps1 <your-token>

param (
    [Parameter(Mandatory=$true)]
    [string]$Token
)

docker run -d --name cloudflared-jobsite --restart unless-stopped cloudflare/cloudflared:latest tunnel run --token $Token

Write-Host "Cloudflare Tunnel started with container name: cloudflared-jobsite"
