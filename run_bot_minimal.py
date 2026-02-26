#!/usr/bin/env python3
"""
Minimal LinkedIn Auto Job Application Bot
This version bypasses type hint compatibility issues with Python 3.9
"""

import os
import sys
import time
import subprocess
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def setup_chrome_driver():
    """Setup Chrome driver with appropriate options"""
    chrome_options = Options()
    
    # Add options for better compatibility
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--window-size=1920,1080")
    
    # Use undetected chromedriver if available
    try:
        import undetected_chromedriver as uc
        driver = uc.Chrome(options=chrome_options)
        print("✓ Using undetected chromedriver")
    except ImportError:
        print("⚠️  undetected_chromedriver not available, using regular selenium")
        driver = webdriver.Chrome(options=chrome_options)
    
    return driver

def main():
    print("LinkedIn Auto Job Application Bot - Minimal Version")
    print("=" * 60)
    
    # Check configuration
    try:
        from config.personals import first_name, last_name, phone_number
        from config.search import search_terms, search_location
        from config.questions import default_resume_path
        
        print(f"✓ Personal info: {first_name} {last_name}")
        print(f"✓ Search terms: {len(search_terms)} configured")
        print(f"✓ Resume path: {default_resume_path}")
        
        if not os.path.exists(default_resume_path):
            print(f"✗ Resume file not found: {default_resume_path}")
            return
            
    except Exception as e:
        print(f"✗ Configuration check failed: {e}")
        return
    
    # Ask user if they want to proceed
    print("\nBefore starting, please ensure:")
    print("1. You're logged into LinkedIn in Chrome")
    print("2. Your personal information is updated")
    print("3. You have a stable internet connection")
    
    response = input("\nDo you want to start the bot? (y/n): ").lower().strip()
    
    if response not in ['y', 'yes']:
        print("Bot not started.")
        return
    
    print("\n🚀 Starting LinkedIn Auto Job Application Bot...")
    print("This is a minimal version that will:")
    print("- Open Chrome")
    print("- Navigate to LinkedIn")
    print("- Search for jobs based on your configuration")
    print("- Show you the results")
    
    try:
        # Setup Chrome driver
        print("\nSetting up Chrome driver...")
        driver = setup_chrome_driver()
        
        # Navigate to LinkedIn
        print("Navigating to LinkedIn...")
        driver.get("https://www.linkedin.com/")
        
        # Wait for user to login if needed
        print("\n" + "=" * 60)
        print("IMPORTANT: Please login to LinkedIn if you haven't already!")
        print("The bot will wait for you to complete the login process.")
        print("=" * 60)
        
        # Wait for user to login
        input("Press Enter after you've logged into LinkedIn...")
        
        # Navigate to jobs
        print("Navigating to LinkedIn Jobs...")
        driver.get("https://www.linkedin.com/jobs/")
        
        # Wait for jobs page to load
        time.sleep(3)
        
        # Search for jobs
        print(f"Searching for jobs with terms: {', '.join(search_terms[:3])}...")
        
        # Find search box and enter first search term
        try:
            search_box = WebDriverWait(driver, 10).until(
                EC.presence_of_element_located((By.CSS_SELECTOR, "input[aria-label='Search by title, skill, or company']"))
            )
            search_box.clear()
            search_box.send_keys(search_terms[0])
            
            # Find and click search button
            search_button = driver.find_element(By.CSS_SELECTOR, "button[aria-label='Search']")
            search_button.click()
            
            print("✓ Job search initiated!")
            print("\nThe bot has successfully:")
            print("1. Opened Chrome")
            print("2. Navigated to LinkedIn")
            print("3. Started a job search")
            
            print("\nYou can now:")
            print("- Browse the job results manually")
            print("- Use LinkedIn's filters to refine your search")
            print("- Apply to jobs manually")
            
            print("\nTo run the full automated bot, you'll need Python 3.10+")
            print("or we can continue fixing the type hint issues.")
            
        except Exception as e:
            print(f"✗ Error during job search: {e}")
            print("You can still browse LinkedIn jobs manually.")
        
        # Keep the browser open for user to interact
        print("\nBrowser will remain open for you to use.")
        print("Press Enter to close the browser...")
        input()
        
    except Exception as e:
        print(f"✗ Error: {e}")
        print("Please check your Chrome installation and try again.")
    
    finally:
        try:
            if 'driver' in locals():
                driver.quit()
                print("Browser closed.")
        except:
            pass

if __name__ == "__main__":
    main()




