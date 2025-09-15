#!/bin/bash

# ClinicIQ Website Deployment Script
# Usage: ./deploy.sh [vercel|netlify|build-only]

set -e

echo "🚀 ClinicIQ Website Deployment Script"
echo "======================================"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Run this script from the project root."
    exit 1
fi

# Default to vercel if no argument provided
PLATFORM=${1:-vercel}

echo "📋 Pre-deployment checks..."

# Check if build succeeds
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi

echo "✅ Build successful!"

# Check if git is clean (optional warning)
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  Warning: You have uncommitted changes."
    echo "   Consider committing your changes first."
    read -p "   Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Deployment cancelled."
        exit 1
    fi
fi

case $PLATFORM in
    "vercel")
        echo "🚀 Deploying to Vercel..."
        echo "   This will open your browser for authentication if needed."
        vercel --prod
        ;;
    "netlify")
        echo "🚀 Deploying to Netlify..."
        netlify deploy --prod
        ;;
    "build-only")
        echo "📦 Build complete. Files ready for manual deployment."
        echo "   Upload the .next/ directory to your hosting provider."
        ;;
    *)
        echo "❌ Unknown platform: $PLATFORM"
        echo "   Usage: ./deploy.sh [vercel|netlify|build-only]"
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo ""
echo "📋 Next steps:"
echo "   1. Configure custom domain (cliniciq.com.au)"
echo "   2. Set up SSL certificate (automatic with Vercel/Netlify)"
echo "   3. Test the deployed website"
echo "   4. Set up analytics (optional)"
echo ""
echo "📖 See DEPLOYMENT_GUIDE.md for detailed instructions."