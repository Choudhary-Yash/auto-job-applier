# LinkedIn Auto Job Application Bot - Setup Guide

## 🚀 Quick Start

This bot automates LinkedIn job applications by searching for relevant jobs, answering application questions, and submitting applications automatically.

## 📋 Prerequisites

- ✅ Python 3.10+ (Already installed)
- ✅ Google Chrome (Already installed)
- ✅ Dependencies (Already installed)

## ⚙️ Configuration Steps

### 1. Personal Information (`config/personals.py`)
Edit the following fields with your actual information:
```python
first_name = "Your First Name"
middle_name = "Your Middle Name"  # or ""
last_name = "Your Last Name"
phone_number = "Your Phone Number"
current_city = "Your City"  # or leave empty for auto-fill
street = "Your Street Address"
state = "Your State"
zipcode = "Your Zip Code"
country = "Your Country"
```

### 2. Job Search Preferences (`config/search.py`)
Customize your job search:
```python
search_terms = ["Software Engineer", "Python Developer", "Your Job Titles"]
search_location = "United States"  # or your preferred location
easy_apply_only = True  # Set to False if you want to apply to all jobs
experience_level = ["Entry level", "Mid-Senior level"]  # Your preferred levels
job_type = ["Full-time"]  # Your preferred job types
on_site = ["Remote", "Hybrid"]  # Your preferred work arrangements
```

### 3. Application Questions (`config/questions.py`)
Set your answers for common application questions:
```python
years_of_experience = "5"  # Your years of experience
require_visa = "No"  # "Yes" or "No"
website = "https://your-portfolio.com"  # Your portfolio or ""
linkedIn = "https://www.linkedin.com/in/your-profile/"
us_citizenship = "U.S. Citizen/Permanent Resident"  # Your citizenship status
desired_salary = 120000  # Your desired salary (no quotes)
current_ctc = 800000  # Your current salary (no quotes)
notice_period = 30  # Your notice period in days
```

### 4. Bot Settings (`config/settings.py`)
Configure bot behavior:
```python
run_in_background = False  # Set to True for headless mode
safe_mode = True  # Recommended for first run
stealth_mode = False  # Set to True to avoid bot detection (experimental)
keep_screen_awake = True  # Prevents screen sleep during operation
```

### 5. LinkedIn Credentials (`config/secrets.py`)
Optional: Add your LinkedIn login credentials:
```python
username = "your-email@example.com"
password = "your-password"
```

**Note**: If you don't provide credentials, the bot will use your saved browser profile.

### 6. Resume Setup
Place your resume in `all resumes/default/resume.pdf` or update the path in `config/questions.py`.

## 🎯 How to Run

### Option 1: Run the Bot Directly
```bash
python3 runAiBot.py
```

### Option 2: Run the Web Interface
```bash
python3 app.py
```
Then open http://localhost:5000 in your browser to view application history.

## ⚠️ Important Notes

1. **LinkedIn Terms**: Ensure you comply with LinkedIn's terms of service
2. **Rate Limiting**: The bot includes delays to mimic human behavior
3. **Resume**: Make sure your resume is up-to-date and relevant
4. **Testing**: Start with a small number of applications to test
5. **Monitoring**: Keep an eye on the bot during operation

## 🔧 Troubleshooting

### Common Issues:
1. **Chrome Driver**: If you get driver errors, set `stealth_mode = True` in settings
2. **Login Issues**: Make sure you're logged into LinkedIn in Chrome
3. **Permission Errors**: Ensure the bot has access to create files in the project directory

### Performance Tips:
1. Set `run_in_background = True` for better performance
2. Use `safe_mode = True` if you have multiple Chrome profiles
3. Adjust `click_gap` in settings if you experience timing issues

## 📊 What the Bot Does

1. **Job Search**: Searches LinkedIn using your configured terms and filters
2. **Auto-Fill**: Automatically fills application forms with your information
3. **Smart Filtering**: Skips jobs that don't match your criteria
4. **Tracking**: Records all applications in CSV files
5. **Resume Management**: Uploads your resume automatically

## 🎉 You're Ready!

After configuring the files above, you can run the bot and it will start applying to jobs automatically. The bot will:
- Search for jobs matching your criteria
- Fill out application forms
- Submit applications
- Track all activity in CSV files
- Provide a web interface to monitor progress

**Happy Job Hunting! 🚀**




