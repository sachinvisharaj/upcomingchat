# UpcomingChat 🔴

## Overview
A comprehensive platform for UpcomingChat 🔴 aspirants providing study materials, current affairs, SSB preparation resources, practice quizzes, daily defense news updates, NDA past year question papers, user reviews, AI chatbot support, and a Uccoins rewards system with Internet Identity authentication. Features an AI-managed auto-update system for news and quizzes.

## Core Features

### Authentication System
- **Admin Login Page:** Secure login using Internet Identity for administrators, redirects to admin panel upon successful authentication
- **Aspirant Login Page:** Public login using Internet Identity or guest access option, redirects to home dashboard after login
- User session management and logout functionality
- Role-based access control (admin, subAdmin, aspirant, guest)

### User Profile Management
- **Profile Editing Section:** Dedicated page for aspirants to edit their profile information including:
  - Custom name field with text input
  - Gender selection dropdown (Male, Female, Other)
  - Profile picture upload with preview functionality
  - Save and cancel options
- **Profile Picture Upload:** Support for image upload with preview before saving
- **Profile Data Storage:** Backend stores user profile information including name, gender, and profile picture
- **Profile Integration:** Updated profile information reflects throughout the UI including header and greeting displays

### Uccoins Rewards System
- **Coin Tracking:** Rewards logged-in users with 50 Uccoins for every 2 minutes of active time on the website
- **Active Time Detection:** Anti-cheat logic to ensure only genuine active usage accumulates coins (mouse movement, clicks, keyboard activity)
- **Real-time Counter:** Live display showing progress toward next coin reward
- **Uccoins Dashboard Page:** Dedicated page displaying:
  - Current total coin balance
  - Earning history with timestamps and amounts earned
  - Real-time progress counter showing time until next reward
  - Daily/weekly earning statistics
- **Header Integration:** Coin icon in navigation header showing live balance updates for logged-in users
- **Profile Integration:** User profile displays current Uccoins balance and last earned timestamp
- **Guest Restriction:** Only authenticated users can earn and accumulate Uccoins

### AI Content Manager System
- **Automated Content Updates:** AI-powered system that periodically fetches and analyzes content from trusted educational and defense news sources
- **News Auto-Updates:** Daily fetching of India and defense news using HTTP outcalls to reliable news sources
- **Quiz Auto-Generation:** Automatic creation of NDA exam-relevant quiz questions focusing on general knowledge, defense awareness, and current affairs
- **Content Filtering:** AI-based logic to select relevant content and generate properly formatted entries for Current Affairs and Quiz sections
- **Admin Control Panel:** Toggle switches for admins to enable/disable auto-updates for news and quizzes independently
- **Content Review System:** Admin approval workflow for AI-fetched content before publishing
- **Status Dashboard:** Real-time display showing:
  - Time of latest AI update
  - Preview of next scheduled update
  - Success/failure status of recent updates
  - Queue of pending content awaiting admin review

### Navigation Header
- **Brand Logo:** Display UpcomingChat 🔴 logo using the uploaded military emblem image with proper scaling and alignment
- "Admin Login" and "Aspirant Login" buttons visible in top menu when not authenticated
- "Logout" button displayed when user is logged in
- User role indicator showing current login status
- **Uccoins Balance:** Live coin balance display with coin icon for authenticated users
- **Profile Display:** User profile picture and name display in header for authenticated users
- **NDA Application Link:** Smaller "Apply for NDA Exam" link/button in header for consistent navigation
- Navigation links including "Reviews", "Customer Support", "Profile", "Uccoins Dashboard", and "NDA PYQs" pages

### Home Page
- **Hero Banner:** UpcomingChat 🔴 branding with military-themed design aesthetic featuring the uploaded emblem logo prominently displayed next to "UpcomingChat 🔴" and appropriate tagline
- **NDA Application Section:** Prominent "Apply for NDA Exam" button with:
  - Bold red or patriotic gold styling that stands out
  - Mobile-responsive design
  - Redirects to official UPSC NDA website at `https://upsc.gov.in/examinations/National%20Defence%20Academy%20and%20Naval%20Academy%20Examination`
  - Informational note below button: "You will be redirected to the official UPSC website to apply."
- **PYQs Announcement Banner:** Prominent banner/text message stating "📚 NDA PYQs Added — Check the PYQs Section Now!" displayed in the hero or announcement area to inform aspirants about newly added sample question papers
- **Personalized Greeting:** Dynamic greeting message for logged-in aspirants based on their profile:
  - Format: "JAI HIND 🎖️ [Mr./Ms.] [Name]" followed by "How's The Josh! Warrior 💯"
  - Gender-based title prefix (Mr./Ms.) based on user's selected gender
  - Bold animation or typewriter effect for engagement
  - Displays immediately upon login or homepage load
- Platform overview and introduction with UpcomingChat 🔴 branding
- Display latest UpcomingChat 🔴 updates and announcements
- Latest Defense Updates section showing 3-5 recent defense news headlines (including AI-fetched content)
- Quick navigation to all major sections including NDA PYQs
- Personalized dashboard for logged-in aspirants with Uccoins balance summary
- **Power of UpcomingChat 🔴 Infographic Section:** Visually appealing infographic-style grid section positioned near the end of the homepage featuring:
  - Section title: "Power of UpcomingChat 🔴"
  - Grid layout with metallic gold and navy styling consistent with military theme
  - 14 feature cards with icons and short descriptive text:
    - Daily Current Affairs & Defense News 📰
    - AI Auto-updates 🤖
    - NDA Quiz Practice 🧠
    - SSB Preparation 🎯
    - Admin & Sub-admin Panel 🔐
    - Uccoins Reward System 💰
    - Editable Profiles 🧑‍🎓
    - Personalized Greeting 🇮🇳
    - Reviews ⭐⭐⭐⭐⭐
    - AI Support Assistant 💬
    - NDA PYQs PDFs 📚
    - Apply for NDA Exam 🔗
    - Telegram & Community 📱
    - Military Theme ⚔️
  - NDA logo integration as visual branding element
  - Responsive grid design optimized for mobile and desktop
  - Metallic edge styling consistent with overall theme

### Profile Page
- **Profile Information Display:** Shows current user profile including name, gender, and profile picture
- **Edit Profile Button:** Navigation to profile editing section
- **Profile Statistics:** Display user activity, quiz scores, and Uccoins balance
- **Profile Picture Display:** Large profile picture with fallback to default avatar

### About Us Page
- Information about the site creator: "Hacker, web developer, and UpcomingChat 🔴 aspirant — an 11th‑grade student from Jharkhand with knowledge of Python, Java, C++, and other programming languages, passionate about helping fellow UpcomingChat 🔴 aspirants."
- Short motivational message about the platform's mission to guide UpcomingChat 🔴 aspirants with daily updates, current affairs, and study tools
- Professional layout showcasing the creator's background and dedication to helping fellow aspirants
- Text-only layout without creator portrait or avatar
- Telegram group integration: Display "Upcomingchat" group name with "Join on Telegram" button linking to `https://t.me/Upcommingchat`

### Daily Current Affairs
- Daily news updates relevant to defense and general knowledge (manual and AI-generated)
- Defense-related news and developments
- Categorized content for easy browsing
- Archive of previous updates
- AI-sourced content clearly marked with source attribution

### Daily Defense News
- Short news posts on Indian current affairs, Army, and defense updates (manual and AI-generated)
- Each post displays with image thumbnail and headline
- Card-based layout for easy browsing
- Category filters: "India Affairs", "Defense News", "Army"
- Posts sorted by timestamp (newest first)
- Individual post view with full content
- Source attribution for AI-fetched news items

### SSB Preparation
- Tips and guides for SSB interviews
- Practice materials and resources
- Interview preparation strategies
- Success stories and advice

### Quiz Section
- Daily quizzes on general knowledge and defense topics (manual and AI-generated)
- Weekly comprehensive quizzes
- Score tracking and performance analytics for logged-in users
- Question categories: general knowledge, defense, current affairs
- Quiz history and results
- AI-generated questions marked with appropriate indicators

### NDA PYQs (Past Year Question Papers)
- **Dedicated PYQs Page:** Accessible from main navigation menu for authenticated users only
- **Comprehensive Question Papers:** Pre-loaded with NDA past year question papers covering the last 10 years (2015-2024) with proper subject metadata including:
  - Mathematics papers for each year from 2015-2024
  - General Ability Test (GAT) papers for each year from 2015-2024
  - Each PDF properly tagged with year and subject information
- **Question Paper Grid:** Display list/grid of NDA past year question papers with:
  - Year and subject labels (e.g., Mathematics 2023, GAT 2022)
  - Download links for each PDF
  - File size and upload date information
- **Secure Access:** Only authenticated aspirants can view and download PDFs
- **PDF Storage:** Uses existing blob storage system for secure file management
- **Download Tracking:** Track download counts and user access for analytics
- **Search and Filter:** Filter by year, subject, or search by keywords
- **Military Theme Integration:** Consistent styling with bronze/gold military aesthetic

### Reviews Page
- 5-star rating system (⭐ to ⭐⭐⭐⭐⭐) for users to rate the website
- Optional feedback comment field for detailed reviews
- Display overall average rating prominently
- Show latest reviews publicly with star ratings and comments
- Requires user authentication to submit reviews
- Review submission form with star selection and text area

### Customer Support Page
- AI chatbot assistant named "Upcomingchat AI Support"
- Friendly introduction: "I'm your AI Assistant, here to help UpcomingChat 🔴 aspirants!"
- Chat interface styled to match existing theme
- Automatic responses to common UpcomingChat 🔴-related questions including:
  - Syllabus information
  - Exam dates and schedules
  - SSB tips and preparation advice
  - Platform usage guidance
- Real-time chat conversation display
- Message input field and send button

### Admin Panel
- Content management system for administrators and sub-administrators
- **AI Content Management Section:**
  - Toggle controls for enabling/disabling auto-updates for news and quizzes
  - Status dashboard showing latest AI update times and next scheduled updates
  - Content review queue for AI-fetched items awaiting approval
  - Bulk approve/reject functionality for AI-generated content
  - Source management for configuring trusted news and educational sources
- **PYQs Management Section:**
  - Upload functionality for PDF files with metadata (year, subject)
  - Replace existing PDFs with new versions
  - Delete or archive old question papers
  - View download statistics and user access logs
- **Main Admin Access (admin role only):**
  - Team Management section to assign and revoke sub-admin roles
  - User list displaying current roles with ability to assign/revoke subAdmin status
  - User activity monitoring
  - Review moderation: view and delete inappropriate reviews
  - Full content management including deletion capabilities
  - User management and role assignment
  - **Uccoins Management:** View user coin balances and earning histories
  - **User Profile Management:** View and moderate user profiles and profile pictures
  - **AI System Controls:** Full access to AI content manager settings and configurations
  - **PYQs Management:** Full access to upload, replace, and delete question papers
- **Sub-Admin Access (subAdmin role):**
  - Add and edit quiz questions and answers
  - Create and manage current affairs updates
  - Upload and manage defense news posts with image support
  - Create and manage SSB preparation content
  - Review and approve AI-generated content (limited to content approval, not system settings)
  - **PYQs Upload:** Upload new question papers with proper metadata
  - Cannot delete content, manage users, assign roles, or modify AI system settings
  - UI displays explanatory text clarifying sub-admin capabilities and restrictions
- **Shared Access (admin and subAdmin):**
  - Content creation and editing for quiz, news, and current affairs
  - Image upload support for news posts
  - AI-generated content review and approval
  - PYQs upload and metadata management

### Footer
- **Brand Logo:** Display UpcomingChat 🔴 logo using the uploaded military emblem image
- Telegram group integration: Display "Upcomingchat" group name with "Join on Telegram" button linking to `https://t.me/Upcommingchat`
- Standard footer links and information

## Data Storage (Backend)
- User authentication data and session management via Internet Identity
- User roles and permissions (admin, subAdmin, aspirant, guest) with AccessControl module supporting subAdmin role
- Role assignment tracking and sub-admin management with assign/revoke capabilities
- **User Profile Data:**
  - Custom user names
  - Gender selection (Male, Female, Other)
  - Profile picture storage (blob or URL)
  - Profile creation and update timestamps
- **Uccoins System Data:**
  - User coin balances (total accumulated coins per user)
  - Coin earning history with timestamps and amounts
  - Active session tracking for coin accumulation
  - Last activity timestamps for anti-cheat validation
- **AI Content Manager Data:**
  - AI-generated content queue with approval status (pending, approved, rejected)
  - Auto-update settings and configurations (enabled/disabled for news and quizzes)
  - Source URLs and API endpoints for trusted news and educational sources
  - Update schedules and last successful fetch timestamps
  - Content attribution and source tracking for AI-generated items
  - HTTP outcall logs and error tracking
- **NDA PYQs Data:**
  - Question paper metadata (year, subject, file size, upload date)
  - PDF blob storage using existing blob storage system
  - **Comprehensive PYQs Collection:** Pre-loaded question papers covering the last 10 years (2015-2024) with metadata including:
    - Mathematics papers: 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024
    - GAT papers: 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024
    - Each with appropriate file size, upload date, and subject classification
  - Download tracking and user access logs
  - File versioning for replaced question papers
- Current affairs posts with date, title, content, category, and source attribution (manual or AI-generated)
- Defense news items with id, title, summary, category ("India Affairs" | "Defense News" | "Army"), imageUrl, timestamp, and source information
- Quiz questions with options, correct answers, categories, and generation method (manual or AI-created)
- SSB preparation articles and guides
- User quiz scores and performance history (linked to authenticated users)
- Image blob storage for news post images and user profile pictures
- User reviews with rating (1-5 stars), optional comment, user ID, and timestamp
- Chatbot conversation logs and predefined response templates

## Backend Operations
- Content creation operations (addQuizQuestion, addCurrentAffair, addDefenseNews) grant access to both admin and subAdmin roles
- User role management operations restricted to admin role only
- Review moderation and content deletion restricted to admin role only
- Role assignment and revocation operations for subAdmin status
- **AI Content Manager Operations:**
  - Periodic HTTP outcalls to fetch news and educational content from trusted sources
  - AI-based content analysis and filtering to select relevant items
  - Automated generation of quiz questions based on current affairs and defense topics
  - Content formatting and database insertion with proper attribution
  - Admin approval workflow management for AI-generated content
  - Auto-update scheduling and execution with configurable intervals
  - Error handling and retry logic for failed HTTP outcalls
  - Source management and URL validation for content feeds
- **Profile Management Operations:**
  - Create and update user profiles with name, gender, and profile picture
  - Upload and store profile pictures securely
  - Retrieve user profile data for personalized experiences
  - Profile picture validation and processing
- **Uccoins Operations:**
  - Track user active time and award coins automatically
  - Validate active sessions and prevent coin farming
  - Store and retrieve user coin balances and earning history
  - Update coin balances with timestamp logging
- **PYQs Operations:**
  - Upload and store PDF files using blob storage system
  - Store and retrieve question paper metadata
  - **Comprehensive Data Initialization:** Pre-populate backend with NDA question papers covering the last 10 years (2015-2024) with proper metadata for both Mathematics and GAT subjects
  - Track download counts and user access
  - Secure PDF access validation for authenticated users only
  - Replace and version control for updated question papers

## User Interface
- **Military-Inspired Design Theme:** Cohesive modernized military aesthetic throughout the application
- **Color Scheme:** High-contrast navy blue, bronze, and patriotic gold accent colors
- **Metallic Edge Styling:** Buttons, cards, and panels designed with metallic edge style to match the emblem
- Clean, professional design optimized for mobile devices
- Responsive layout using Tailwind CSS maintaining accessibility
- **UpcomingChat 🔴 Branding:** Consistent branding throughout the application with UpcomingChat 🔴 name and uploaded military emblem logo
- **Header Logo:** Uploaded military emblem properly scaled and aligned in the navigation header
- **Hero Section:** Prominently showcases the new emblem logo next to "UpcomingChat 🔴"
- **NDA Application Button:** Prominent "Apply for NDA Exam" button on homepage with:
  - Bold red or patriotic gold styling that stands out
  - Mobile-responsive design
  - Clear call-to-action text
  - Informational note about UPSC website redirect
- **Header NDA Link:** Smaller "Apply for NDA Exam" link/button in header navigation
- **PYQs Announcement:** Visible banner in hero/announcement area displaying "📚 NDA PYQs Added — Check the PYQs Section Now!" with appropriate styling and call-to-action
- **Power of UpcomingChat 🔴 Infographic:** Visually appealing infographic section near the end of homepage featuring:
  - Grid layout with metallic gold and navy styling
  - 14 feature cards with icons and descriptive text
  - NDA logo integration as visual branding
  - Responsive design for mobile and desktop
  - Consistent metallic edge styling
- **Footer Logo:** Uploaded military emblem displayed in footer
- **Meta Titles:** All page titles updated to reflect UpcomingChat 🔴 branding
- **Content Language:** English interface
- Easy navigation between sections with authentication status indicators
- **AI Content Management UI:**
  - Admin dashboard section for AI system controls and status monitoring
  - Toggle switches for enabling/disabling auto-updates
  - Status indicators showing last update times and next scheduled updates
  - Content review interface with approve/reject buttons for AI-generated items
  - Source attribution displays on news and quiz items
  - Visual indicators distinguishing AI-generated from manually created content
- **Profile UI Elements:**
  - Profile editing form with name input, gender dropdown, and image upload
  - Profile picture preview and upload functionality
  - Profile display in header and throughout the application
  - Profile page with comprehensive user information
- **Personalized Greeting:**
  - Dynamic homepage greeting with bold animation or typewriter effect
  - Gender-appropriate title prefixes (Mr./Ms.)
  - Engaging visual presentation of welcome message
- **Uccoins UI Elements:**
  - Coin icon and balance display in header for authenticated users
  - Real-time counter showing progress to next coin reward
  - Uccoins Dashboard with balance, history, and statistics
  - Coin earning notifications and visual feedback
- **NDA PYQs UI Elements:**
  - Grid/list layout for question papers with military-themed cards
  - Year and subject labels with bronze/gold styling
  - Download buttons with secure access indicators
  - Search and filter functionality
  - File information display (size, upload date)
  - Admin upload interface with drag-and-drop functionality
  - **Comprehensive Papers Display:** Pre-loaded question papers covering the last 10 years (2015-2024) visible in grid with proper year/subject labels and download functionality
- Search functionality for content
- Defense News page with card layout and category filtering
- Reviews page with star rating display and review cards
- Customer Support page with chat interface and message bubbles
- Admin panel with role-based UI sections and Team Management interface showing user roles
- Team Management section displays user list with current role assignments and controls for assigning/revoking subAdmin roles
- Sub-admin interface includes explanatory text about permissions and restrictions
- Authentication pages with Internet Identity integration
- Telegram group integration buttons in footer and About Us sections
- **Theme Consistency:** All pages (Home, Admin Panel, News, Quizzes, SSB, PYQs, etc.) inherit the military-inspired theme styling

## User Experience
- Internet Identity authentication for secure access
- Guest access option for aspirants (no coin earning capability)
- Role-based content access and features with granular permissions including subAdmin role
- **NDA Application Access:** Easy access to official UPSC NDA application through prominent buttons on homepage and header navigation
- **AI-Enhanced Content Experience:**
  - Fresh, automatically updated news and quiz content
  - Clear source attribution for transparency
  - Seamless integration of AI-generated and manual content
  - Admin oversight ensuring content quality and relevance
- **Profile Management Experience:**
  - Seamless profile creation and editing workflow
  - Instant profile picture preview and upload
  - Personalized experience throughout the application
  - Profile information persistence across sessions
- **Personalized Homepage Experience:**
  - Dynamic greeting based on user profile and gender
  - Engaging animation effects for welcome message
  - Immediate personalization upon login
  - **PYQs Announcement:** Clear visibility of newly added question papers through prominent banner messaging
- **Power of UpcomingChat 🔴 Experience:**
  - Visual overview of all platform features through infographic section
  - Quick understanding of platform capabilities
  - Enhanced user engagement through visual presentation
- **Uccoins Experience:**
  - Automatic coin accumulation for active, logged-in users
  - Real-time balance updates and earning notifications
  - Comprehensive earning history and statistics tracking
  - Anti-cheat measures ensuring fair coin distribution
- **NDA PYQs Experience:**
  - Secure access to past year question papers for authenticated users only
  - **Comprehensive Papers Access:** Immediate access to question papers covering the last 10 years (2015-2024) for both Mathematics and GAT subjects
  - Easy browsing and filtering of question papers by year and subject
  - Quick download functionality with progress indicators
  - Mobile-optimized PDF viewing experience
- Team Management interface for main admins to assign and revoke sub-admin roles
- Sub-admin access to content creation tools with appropriate restrictions and clear capability explanations
- Optional user accounts for quiz score tracking and personalized experience
- Fast loading times and smooth navigation
- Offline-friendly design for mobile users
- Quick access to latest defense updates from homepage (including AI-fetched content)
- Easy access to Telegram community group
- Seamless login/logout experience with proper redirects
- Interactive review submission with star selection
- Real-time AI chatbot assistance for instant support
