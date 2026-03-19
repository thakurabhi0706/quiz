# 🚀 Deploy Your Quiz Online - Step by Step

## Option 1: GitHub Pages (Recommended - Free & Easy)

### Step 1: Create GitHub Account
1. Go to [github.com](https://github.com)
2. Click "Sign up" and create a free account
3. Verify your email

### Step 2: Create Repository
1. Click the "+" icon in top right → "New repository"
2. Repository name: `quiz`
3. Description: `CAT 2 Quiz Application`
4. Make it **Public**
5. Click "Create repository"

### Step 3: Upload Your Files
1. Click "Add file" → "Upload files"
2. Upload these 3 files:
   - `index.html`
   - `quiz.js`
   - `README.md`
3. Commit changes: "Add quiz application"
4. Click "Commit changes"

### Step 4: Enable GitHub Pages
1. Go to your repository → "Settings" tab
2. Scroll down to "Pages" section
3. Source: Select "Deploy from a branch"
4. Branch: Select "main"
5. Folder: Select "/ (root)"
6. Click "Save"

### Step 5: Get Your URL
1. Wait 2-3 minutes
2. Go back to Settings → Pages
3. Your URL will appear: `https://YOUR_USERNAME.github.io/quiz`
4. Share this URL with friends!

## Option 2: Netlify Drop (Super Fast)

### Step 1: Go to Netlify
1. Visit [netlify.com](https://netlify.com)
2. Click "Sign up" → "Sign up with GitHub"

### Step 2: Deploy
1. Click "Drag and drop your site output here"
2. Drag your entire `quiz` folder
3. Wait 30 seconds
4. Get your URL instantly!

## Option 3: Vercel (Professional)

### Step 1: Install Vercel
```bash
npm install -g vercel
```

### Step 2: Deploy
1. Open terminal in quiz folder
2. Run: `vercel`
3. Follow prompts
4. Get your deployment URL

## 🎯 Quick Test

After deployment, test your URL:
- Should work on any device
- Should work from any network
- Should be mobile-friendly
- Should load in <5 seconds

## 🔧 Troubleshooting

### If GitHub Pages doesn't work:
- Wait 5-10 minutes (it takes time to activate)
- Make sure repository is public
- Check that files are in root folder

### If Netlify doesn't work:
- Make sure you uploaded the entire folder
- Try refreshing after 1 minute

### If Vercel doesn't work:
- Make sure Node.js is installed
- Try `npx vercel` instead of global install

## 📱 Share with Friends

Once deployed, your friends can:
1. Click your URL from anywhere
2. Use any device (phone, tablet, computer)
3. Take the 130-question CAT 2 quiz
4. See their scores instantly

**Example URL:** `https://johnsmith.github.io/quiz`

Good luck! 🚀
